import jwt from 'jsonwebtoken';

export function modelAuthenticateLogin(username: string, password: string) {
  if (username === 'user' && password === 'pass') {
    const payload = { username };
    const token = jwt.sign(payload, process.env.JWT_SECRET as string, { expiresIn: '1m' });
    return { token };
  } else {
    return 'Wrong password';
  }
}

export function modelAuthenticateRefreshToken(refreshToken: string) {
  if (!refreshToken) return { status: 401, data: { message: 'Refresh token required' } };

  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET as string);
    return { status: 200, data: decoded };
  } catch (err: any) {
    console.log(err);
    const isTokenExpired = err.message === 'jwt expired';
    const isTokenInvalid = err.message === 'invalid signature';

    switch (true) {
      case isTokenExpired: {
        const decoded = jwt.decode(refreshToken) as jwt.JwtPayload | null;
        if (!decoded) return { status: 403, data: { message: 'Invalid refresh token' } };
        return { status: 200, data: decoded };
      }
      case isTokenInvalid: {
        return { status: 403, data: { message: 'Invalid refresh token', err } };
      }
      default:
        return { status: 403, data: { message: 'Invalid refresh token', err: err } };
    }
  }
}
