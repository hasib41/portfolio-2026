import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { col } from '../config/firebase.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { contactMessageSchema } from '../validators/schemas.js';
import { HttpError } from '../utils/HttpError.js';

const router = Router();

const submitLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
});

router.post(
  '/',
  submitLimiter,
  validate(contactMessageSchema),
  asyncHandler(async (req, res) => {
    const now = Date.now();
    const payload = {
      ...req.body,
      createdAt: now,
      ip: req.ip,
      userAgent: req.headers['user-agent'] || '',
      read: false,
    };
    const doc = await col('messages').add(payload);
    res.status(201).json({ id: doc.id, ok: true });
  }),
);

router.get(
  '/',
  requireAuth,
  requireAdmin,
  asyncHandler(async (_req, res) => {
    const snap = await col('messages').orderBy('createdAt', 'desc').limit(200).get();
    res.json(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  }),
);

router.patch(
  '/:id',
  requireAuth,
  requireAdmin,
  asyncHandler(async (req, res) => {
    const { read } = req.body;
    if (typeof read !== 'boolean') throw new HttpError(400, 'Body requires { read: boolean }');
    await col('messages').doc(req.params.id).set({ read, updatedAt: Date.now() }, { merge: true });
    res.json({ id: req.params.id, read });
  }),
);

router.delete(
  '/:id',
  requireAuth,
  requireAdmin,
  asyncHandler(async (req, res) => {
    await col('messages').doc(req.params.id).delete();
    res.json({ id: req.params.id });
  }),
);

export default router;
