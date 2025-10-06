import jwt from 'jsonwebtoken';
import { randomBytes } from 'crypto';
import { jwtConfig } from '../config/jwt';
import { JWTPayload, TokenPair } from '../types';
import { RefreshToken } from '../models/RefreshToken.model';
import { VerificationToken } from '../models/VerificationToken.model';
import { ApiError } from '../utils/ApiError';
import { logger } from '../utils/logger';
import mongoose from 'mongoose';

class TokenService {
  generateAccessToken(payload: JWTPayload): string {
    return jwt.sign(payload, jwtConfig.accessSecret, {
      expiresIn: jwtConfig.accessExpiry,
    });
  }

  generateRefreshToken(payload: JWTPayload): string {
    return jwt.sign(payload, jwtConfig.refreshSecret, {
      expiresIn: jwtConfig.refreshExpiry,
    });
  }

  async generateTokenPair(userId: string, email: string): Promise<TokenPair> {
    const payload: JWTPayload = { userId, email };

    const accessToken = this.generateAccessToken(payload);
    const refreshToken = this.generateRefreshToken(payload);

    // Store refresh token in database
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

    await RefreshToken.create({
      userId,
      token: refreshToken,
      expiresAt,
    });

    return { accessToken, refreshToken };
  }

  verifyAccessToken(token: string): JWTPayload {
    try {
      return jwt.verify(token, jwtConfig.accessSecret) as JWTPayload;
    } catch (error) {
      logger.error('Access token verification failed', error);
      throw ApiError.unauthorized('Invalid or expired access token');
    }
  }

  verifyRefreshToken(token: string): JWTPayload {
    try {
      return jwt.verify(token, jwtConfig.refreshSecret) as JWTPayload;
    } catch (error) {
      logger.error('Refresh token verification failed', error);
      throw ApiError.unauthorized('Invalid or expired refresh token');
    }
  }

  async validateRefreshToken(token: string): Promise<boolean> {
    const storedToken = await RefreshToken.findOne({ token });

    if (!storedToken) {
      return false;
    }

    if (storedToken.isExpired()) {
      await RefreshToken.deleteOne({ _id: storedToken._id });
      return false;
    }

    return true;
  }

  async revokeRefreshToken(token: string): Promise<void> {
    await RefreshToken.deleteOne({ token });
  }

  async revokeAllUserTokens(userId: string): Promise<void> {
    await RefreshToken.deleteMany({ userId });
  }

  generateVerificationToken(): string {
    return randomBytes(32).toString('hex');
  }

  async createVerificationToken(
    userId: mongoose.Types.ObjectId,
    type: 'email-verification' | 'password-reset'
  ): Promise<string> {
    // Delete any existing tokens of the same type for this user
    await VerificationToken.deleteMany({ userId, type });

    const token = this.generateVerificationToken();
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 15); // 15 minutes

    await VerificationToken.create({
      userId,
      token,
      type,
      expiresAt,
    });

    return token;
  }

  async validateVerificationToken(
    token: string,
    type: 'email-verification' | 'password-reset'
  ): Promise<mongoose.Types.ObjectId | null> {
    const verificationToken = await VerificationToken.findOne({ token, type });

    if (!verificationToken) {
      return null;
    }

    if (verificationToken.isExpired()) {
      await VerificationToken.deleteOne({ _id: verificationToken._id });
      return null;
    }

    return verificationToken.userId;
  }

  async deleteVerificationToken(token: string): Promise<void> {
    await VerificationToken.deleteOne({ token });
  }
}

export const tokenService = new TokenService();
