import { env } from '../config/env.js';
import { HttpError } from '../utils/HttpError.js';

export function requireAuth(req, _res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) throw new HttpError(401, 'Missing bearer token');
  if (token !== env.adminToken) throw new HttpError(401, 'Invalid token');
  req.user = { email: env.adminEmail, admin: true };
  next();
}

export const requireAdmin = (_req, _res, next) => next();
