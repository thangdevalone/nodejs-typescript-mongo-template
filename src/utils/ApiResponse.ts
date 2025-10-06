import { Response } from 'express';
import { ApiResponseData } from '../types';

export class ApiResponse {
  static success<T>(
    res: Response,
    message: string,
    data?: T,
    statusCode = 200
  ): Response<ApiResponseData<T>> {
    return res.status(statusCode).json({
      success: true,
      message,
      data,
    });
  }

  static error(res: Response, message: string, statusCode = 500): Response<ApiResponseData> {
    return res.status(statusCode).json({
      success: false,
      message,
    });
  }

  static created<T>(res: Response, message: string, data?: T): Response<ApiResponseData<T>> {
    return this.success(res, message, data, 201);
  }

  static noContent(res: Response): Response {
    return res.status(204).send();
  }
}
