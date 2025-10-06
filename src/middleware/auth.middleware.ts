import { Request, Response, NextFunction } from 'express';
import { tokenService } from '../services/token.service';
import { User } from '../models/User.model';
import { ApiError } from '../utils/ApiError';
import { asyncHandler } from '../utils/asyncHandler';

export const authenticate = asyncHandler(
  async (req: Request, _res: Response, next: NextFunction) => {
    // Get token from cookie or Authorization header
    let token = req.cookies?.accessToken;

    if (!token) {
      const authHeader = req.headers.authorization;
      if (authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.substring(7);
      }
    }

    if (!token) {
      throw ApiError.unauthorized('Access token is required');
    }

    // Verify token
    const payload = tokenService.verifyAccessToken(token);

    // Get user from database
    const user = await User.findById(payload.userId);

    if (!user) {
      throw ApiError.unauthorized('User not found');
    }

    if (!user.isEmailVerified) {
      throw ApiError.forbidden('Please verify your email');
    }

    // Attach user to request
    req.user = user;

    next();
  }
);

export const authorize = (...roles: string[]) => {
  return asyncHandler(async (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      throw ApiError.unauthorized('Authentication required');
    }

    if (!roles.includes(req.user.role)) {
      throw ApiError.forbidden('You do not have permission to perform this action');
    }

    next();
  });
};

export const optionalAuth = asyncHandler(
  async (req: Request, _res: Response, next: NextFunction) => {
    try {
      let token = req.cookies?.accessToken;

      if (!token) {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
          token = authHeader.substring(7);
        }
      }

      if (token) {
        const payload = tokenService.verifyAccessToken(token);
        const user = await User.findById(payload.userId);

        if (user && user.isEmailVerified) {
          req.user = user;
        }
      }
    } catch (error) {
      // Silently fail for optional auth
    }

    next();
  }
);
