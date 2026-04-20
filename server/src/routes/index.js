import { Router } from 'express';
import profile from './profile.js';
import contact from './contact.js';
import uploads from './uploads.js';
import { makeResourceRouter } from './resource.js';
import {
  projectSchema,
  experienceSchema,
  stackSchema,
  testimonialSchema,
  scanMetricSchema,
  nowItemSchema,
  tickerItemSchema,
} from '../validators/schemas.js';

const router = Router();

router.get('/health', (_req, res) => res.json({ ok: true, time: Date.now() }));

router.use('/profile', profile);
router.use('/projects', makeResourceRouter('projects', projectSchema));
router.use('/experience', makeResourceRouter('experience', experienceSchema));
router.use('/stack', makeResourceRouter('stack', stackSchema));
router.use('/testimonials', makeResourceRouter('testimonials', testimonialSchema));
router.use('/metrics', makeResourceRouter('metrics', scanMetricSchema));
router.use('/now', makeResourceRouter('now', nowItemSchema));
router.use('/ticker', makeResourceRouter('ticker', tickerItemSchema));
router.use('/messages', contact);
router.use('/uploads', uploads);

export default router;
