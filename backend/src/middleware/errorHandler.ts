import { Request, Response, NextFunction } from 'express';
import { Prisma } from '@prisma/client';
import { AppError } from '@/utils/AppError';
import { logger } from '@/utils/logger';

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let err = { ...error };
  err.message = error.message;

  // Log error
  logger.error(error);

  // Prisma errors
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    let message = 'Database error';
    let statusCode = 400;

    switch (error.code) {
      case 'P2002':
        message = 'Duplicate field value entered';
        statusCode = 400;
        break;
      case 'P2014':
        message = 'Invalid ID';
        statusCode = 400;
        break;
      case 'P2003':
        message = 'Invalid input data';
        statusCode = 400;
        break;
      case 'P2025':
        message = 'Record not found';
        statusCode = 404;
        break;
      default:
        message = 'Database operation failed';
        statusCode = 500;
    }

    err = new AppError(message, statusCode);
  }

  // Prisma validation errors
  if (error instanceof Prisma.PrismaClientValidationError) {
    const message = 'Invalid data provided';
    err = new AppError(message, 400);
  }

  // JWT errors
  if (error.name === 'JsonWebTokenError') {
    const message = 'Invalid token';
    err = new AppError(message, 401);
  }

  if (error.name === 'TokenExpiredError') {
    const message = 'Token expired';
    err = new AppError(message, 401);
  }

  // Validation errors
  if (error.name === 'ValidationError') {
    const message = Object.values(error as any).map((val: any) => val.message).join(', ');
    err = new AppError(message, 400);
  }

  // Cast errors
  if (error.name === 'CastError') {
    const message = 'Resource not found';
    err = new AppError(message, 404);
  }

  res.status((err as AppError).statusCode || 500).json({
    success: false,
    error: {
      message: (err as AppError).message || 'Server Error',
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    }
  });
};