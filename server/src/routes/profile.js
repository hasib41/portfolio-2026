import { Router } from 'express';
import { col } from '../config/firebase.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { profileSchema } from '../validators/schemas.js';

const router = Router();
const PROFILE_DOC = 'main';

const ref = () => col('profile').doc(PROFILE_DOC);

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const doc = await ref().get();
    res.json(doc.exists ? { id: doc.id, ...doc.data() } : null);
  }),
);

router.put(
  '/',
  requireAuth,
  requireAdmin,
  validate(profileSchema),
  asyncHandler(async (req, res) => {
    const payload = { ...req.body, updatedAt: Date.now() };
    await ref().set(payload, { merge: true });
    const doc = await ref().get();
    res.json({ id: doc.id, ...doc.data() });
  }),
);

export default router;
