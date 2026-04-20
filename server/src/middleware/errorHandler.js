import { ZodError } from 'zod';
import { HttpError } from '../utils/HttpError.js';
import { isProd } from '../config/env.js';

export function notFound(req, res) {
  res.status(404).json({ error: 'Not found', path: req.path });
}

export function errorHandler(err, req, res, _next) {
  if (err instanceof ZodError) {
    return res.status(400).json({ error: 'Validation failed', issues: err.issues });
  }
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message, details: err.details });
  }
  if (!isProd) console.error(err);
  res.status(500).json({ error: 'Internal server error' });
}
