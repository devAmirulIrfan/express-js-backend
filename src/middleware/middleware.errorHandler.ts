import { NextFunction, Request, Response } from 'express';

export function httpErrorHandler(err: any, req: Request, res: Response, _next: NextFunction) {
  console.error(err.stack);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Something went wrong';

  res.status(statusCode).json({
    success: false,
    status: statusCode,
    message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
}
