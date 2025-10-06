import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';

export const healthCheck = asyncHandler(async (_req: Request, res: Response) => {
  const dbStatus =
    mongoose.connection.readyState === mongoose.ConnectionStates.connected
      ? 'connected'
      : 'disconnected';

  const healthData = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    database: dbStatus,
    memory: {
      used: Math.round((process.memoryUsage().heapUsed / 1024 / 1024) * 100) / 100,
      total: Math.round((process.memoryUsage().heapTotal / 1024 / 1024) * 100) / 100,
    },
  };

  ApiResponse.success(res, 'Service is healthy', healthData);
});
