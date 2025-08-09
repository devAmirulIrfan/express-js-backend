import { NextFunction, Request, Response } from 'express';
import { modelAuthenticateLogin, modelAuthenticateRefreshToken } from '../models/model.authenticate';
import jwt from 'jsonwebtoken';

export const login = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, password } = req.body;
    const login = modelAuthenticateLogin(username, password);
    res.json(login);
  } catch (error) {
    next(error);
  }
};

export const refreshToken = (req: Request, res: Response) => {
  const { refreshToken } = req.body;

  const response = modelAuthenticateRefreshToken(refreshToken);

  if (response.status !== 200) return res.status(response.status).json(response.data);

  const decodedPayload = response.data as jwt.JwtPayload;

  const newJwtToken = jwt.sign({ username: decodedPayload.username }, process.env.JWT_SECRET as string, {
    expiresIn: '5m',
  });

  return res.json({ accessToken: newJwtToken });
};
