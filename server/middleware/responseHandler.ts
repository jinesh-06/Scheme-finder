import { Response } from 'express';
import { APIResponse } from '../../src/types';

export function sendSuccess<T>(res: Response, data: T, statusCode = 200) {
  const response: APIResponse<T> = {
    success: true,
    data,
    error: null,
  };
  return res.status(statusCode).json(response);
}

export function sendError(res: Response, code: string, message: string, statusCode = 400) {
  const response: APIResponse<null> = {
    success: false,
    data: null,
    error: {
      code,
      message,
    },
  };
  return res.status(statusCode).json(response);
}
