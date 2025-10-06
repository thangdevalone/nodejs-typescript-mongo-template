import { User, IUser } from '../models/User.model';
import { tokenService } from './token.service';
import { emailService } from './email.service';
import { ApiError } from '../utils/ApiError';
import { TokenPair } from '../types';
import { logger } from '../utils/logger';

interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

interface LoginData {
  email: string;
  password: string;
}

class AuthService {
  async register(data: RegisterData): Promise<IUser> {
    const { email, password, firstName, lastName } = data;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw ApiError.conflict('User with this email already exists');
    }

    // Create user
    const user = await User.create({
      email,
      password,
      firstName,
      lastName,
      isEmailVerified: false,
    });

    // Generate verification token
    const verificationToken = await tokenService.createVerificationToken(
      user._id,
      'email-verification'
    );

    // Send verification email
    try {
      await emailService.sendVerificationEmail(email, firstName, verificationToken);
    } catch (error) {
      logger.error('Failed to send verification email', error);
      // Don't throw error here - user is created, just log the email failure
    }

    return user;
  }

  async login(data: LoginData): Promise<{ user: IUser; tokens: TokenPair }> {
    const { email, password } = data;

    // Find user with password field
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    // Check if email is verified
    if (!user.isEmailVerified) {
      throw ApiError.forbidden('Please verify your email before logging in');
    }

    // Generate tokens
    const tokens = await tokenService.generateTokenPair(user._id.toString(), user.email);

    // Remove password from user object
    user.password = undefined as unknown as string;

    return { user, tokens };
  }

  async verifyEmail(token: string): Promise<IUser> {
    const userId = await tokenService.validateVerificationToken(token, 'email-verification');

    if (!userId) {
      throw ApiError.badRequest('Invalid or expired verification token');
    }

    const user = await User.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found');
    }

    if (user.isEmailVerified) {
      throw ApiError.badRequest('Email is already verified');
    }

    user.isEmailVerified = true;
    await user.save();

    // Delete the verification token
    await tokenService.deleteVerificationToken(token);

    // Send welcome email
    try {
      await emailService.sendWelcomeEmail(user.email, user.firstName);
    } catch (error) {
      logger.error('Failed to send welcome email', error);
    }

    return user;
  }

  async resendVerificationEmail(email: string): Promise<void> {
    const user = await User.findOne({ email });

    if (!user) {
      throw ApiError.notFound('User not found');
    }

    if (user.isEmailVerified) {
      throw ApiError.badRequest('Email is already verified');
    }

    // Generate new verification token
    const verificationToken = await tokenService.createVerificationToken(
      user._id,
      'email-verification'
    );

    // Send verification email
    await emailService.sendVerificationEmail(email, user.firstName, verificationToken);
  }

  async refreshTokens(refreshToken: string): Promise<TokenPair> {
    // Verify token signature
    const payload = tokenService.verifyRefreshToken(refreshToken);

    // Validate token exists in database
    const isValid = await tokenService.validateRefreshToken(refreshToken);
    if (!isValid) {
      throw ApiError.unauthorized('Invalid refresh token');
    }

    // Revoke old refresh token
    await tokenService.revokeRefreshToken(refreshToken);

    // Generate new token pair
    const tokens = await tokenService.generateTokenPair(payload.userId, payload.email);

    return tokens;
  }

  async logout(refreshToken: string): Promise<void> {
    await tokenService.revokeRefreshToken(refreshToken);
  }

  async getUserById(userId: string): Promise<IUser> {
    const user = await User.findById(userId);

    if (!user) {
      throw ApiError.notFound('User not found');
    }

    return user;
  }
}

export const authService = new AuthService();
