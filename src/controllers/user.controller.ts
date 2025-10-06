import { Request, Response } from 'express';
import { User } from '../models/User.model';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { asyncHandler } from '../utils/asyncHandler';

export const getAllUsers = asyncHandler(async (_req: Request, res: Response) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });

  ApiResponse.success(res, 'Users retrieved successfully', {
    users,
    count: users.length,
  });
});

export const getUserById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const user = await User.findById(id).select('-password');

  if (!user) {
    throw ApiError.notFound('User not found');
  }

  ApiResponse.success(res, 'User retrieved successfully', { user });
});

export const updateUser = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { firstName, lastName } = req.body;

  // Check if user is updating their own profile or is admin
  if (req.user?._id.toString() !== id && req.user?.role !== 'admin') {
    throw ApiError.forbidden('You can only update your own profile');
  }

  const user = await User.findById(id);

  if (!user) {
    throw ApiError.notFound('User not found');
  }

  if (firstName) user.firstName = firstName;
  if (lastName) user.lastName = lastName;

  await user.save();

  ApiResponse.success(res, 'User updated successfully', {
    user: {
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
    },
  });
});

export const deleteUser = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  // Only admins can delete users
  if (req.user?.role !== 'admin') {
    throw ApiError.forbidden('Only admins can delete users');
  }

  const user = await User.findById(id);

  if (!user) {
    throw ApiError.notFound('User not found');
  }

  await User.deleteOne({ _id: id });

  ApiResponse.success(res, 'User deleted successfully');
});
