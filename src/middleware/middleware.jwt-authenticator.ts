import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

export const middlewareJwtAuthenticator = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) return res.status(403).json({ message: 'Access denied. No token provided.' });

  const token = authHeader.split(' ')[1];

  if (!token) return res.status(403).json({ message: 'Access denied. Invalid token format.' });

  jwt.verify(token, process.env.JWT_SECRET as string, (err) => {
    if (!err) {
      next();
      return;
    }
    const isTokenExpired = err.message === 'jwt expired';
    const isTokenInvalid = err.message === 'invalid signature';
    if (isTokenExpired) return res.status(401).json({ message: 'Token expired' });
    if (isTokenInvalid) return res.status(403).json({ message: 'Invalid token' });
    next();
  });
};
