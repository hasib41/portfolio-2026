import { Router } from 'express';
import { makeCrud } from '../utils/crud.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

export function makeResourceRouter(collection, schema, opts) {
  const router = Router();
  const crud = makeCrud(collection, opts);

  router.get('/', asyncHandler(async (_req, res) => res.json(await crud.list())));
  router.get('/:id', asyncHandler(async (req, res) => res.json(await crud.get(req.params.id))));

  router.post(
    '/',
    requireAuth,
    requireAdmin,
    validate(schema),
    asyncHandler(async (req, res) => res.status(201).json(await crud.create(req.body))),
  );
  router.put(
    '/:id',
    requireAuth,
    requireAdmin,
    validate(schema.partial()),
    asyncHandler(async (req, res) => res.json(await crud.update(req.params.id, req.body))),
  );
  router.delete(
    '/:id',
    requireAuth,
    requireAdmin,
    asyncHandler(async (req, res) => res.json(await crud.remove(req.params.id))),
  );

  return router;
}
