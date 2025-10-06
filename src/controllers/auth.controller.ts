import { Request, Response } from 'express';
import { authService } from '../services/auth.service';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { asyncHandler } from '../utils/asyncHandler';
import { accessTokenCookieOptions, refreshTokenCookieOptions } from '../config/jwt';

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { email, password, firstName, lastName } = req.body;

  const user = await authService.register({
    email,
    password,
    firstName,
    lastName,
  });

  ApiResponse.created(
    res,
    'Registration successful. Please check your email to verify your account.',
    {
      user: {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        isEmailVerified: user.isEmailVerified,
      },
    }
  );
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const { user, tokens } = await authService.login({ email, password });

  // Set tokens in HTTP-only cookies
  res.cookie('accessToken', tokens.accessToken, accessTokenCookieOptions);
  res.cookie('refreshToken', tokens.refreshToken, refreshTokenCookieOptions);

  ApiResponse.success(res, 'Login successful', {
    user: {
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      isEmailVerified: user.isEmailVerified,
    },
    tokens,
  });
});

export const verifyEmail = asyncHandler(async (req: Request, res: Response) => {
  const { token } = req.body;

  const user = await authService.verifyEmail(token);

  ApiResponse.success(res, 'Email verified successfully', {
    user: {
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      isEmailVerified: user.isEmailVerified,
    },
  });
});

export const resendVerification = asyncHandler(async (req: Request, res: Response) => {
  const { email } = req.body;

  await authService.resendVerificationEmail(email);

  ApiResponse.success(res, 'Verification email sent successfully');
});

export const refreshToken = asyncHandler(async (req: Request, res: Response) => {
  const refreshToken = req.cookies?.refreshToken;

  if (!refreshToken) {
    throw ApiError.unauthorized('Refresh token is required');
  }

  const tokens = await authService.refreshTokens(refreshToken);

  // Set new tokens in HTTP-only cookies
  res.cookie('accessToken', tokens.accessToken, accessTokenCookieOptions);
  res.cookie('refreshToken', tokens.refreshToken, refreshTokenCookieOptions);

  ApiResponse.success(res, 'Tokens refreshed successfully', { tokens });
});

export const logout = asyncHandler(async (req: Request, res: Response) => {
  const refreshToken = req.cookies?.refreshToken;

  if (refreshToken) {
    await authService.logout(refreshToken);
  }

  // Clear cookies
  res.clearCookie('accessToken');
  res.clearCookie('refreshToken');

  ApiResponse.success(res, 'Logout successful');
});

export const getProfile = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) {
    throw ApiError.unauthorized('User not authenticated');
  }

  ApiResponse.success(res, 'Profile retrieved successfully', {
    user: {
      id: req.user._id,
      email: req.user.email,
      firstName: req.user.firstName,
      lastName: req.user.lastName,
      role: req.user.role,
      isEmailVerified: req.user.isEmailVerified,
      createdAt: req.user.createdAt,
    },
  });
});
