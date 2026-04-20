import { Router } from 'express';
import multer from 'multer';
import { bucket, col } from '../config/firebase.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { HttpError } from '../utils/HttpError.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED.includes(file.mimetype)) {
      return cb(new Error('Only JPEG / PNG / WEBP / GIF images allowed'));
    }
    cb(null, true);
  },
});

router.post(
  '/profile-photo',
  requireAuth,
  requireAdmin,
  upload.single('file'),
  asyncHandler(async (req, res) => {
    const file = req.file;
    if (!file) throw new HttpError(400, 'No file uploaded (field name: "file")');

    const ext = file.mimetype.split('/')[1];
    const path = `profile/photo_${Date.now()}.${ext}`;
    const b = bucket();
    const f = b.file(path);

    await f.save(file.buffer, {
      contentType: file.mimetype,
      metadata: { cacheControl: 'public, max-age=31536000' },
      resumable: false,
    });
    await f.makePublic();

    const url = `https://storage.googleapis.com/${b.name}/${encodeURI(path)}`;

    const profileRef = col('profile').doc('main');
    const prev = await profileRef.get();
    const prevPath = prev.exists ? prev.data().photoPath : null;

    await profileRef.set(
      { photoUrl: url, photoPath: path, updatedAt: Date.now() },
      { merge: true },
    );

    if (prevPath && prevPath !== path) {
      await b.file(prevPath).delete().catch(() => {});
    }

    res.json({ url, path });
  }),
);

router.delete(
  '/profile-photo',
  requireAuth,
  requireAdmin,
  asyncHandler(async (_req, res) => {
    const profileRef = col('profile').doc('main');
    const prev = await profileRef.get();
    const prevPath = prev.exists ? prev.data().photoPath : null;

    if (prevPath) {
      await bucket().file(prevPath).delete().catch(() => {});
    }
    await profileRef.set({ photoUrl: '', photoPath: '', updatedAt: Date.now() }, { merge: true });
    res.json({ ok: true });
  }),
);

export default router;
