import { Fact, InMemoryStore, type Storage } from 'anketa-core';
import { validPath } from 'anketa-core/base';
import { Router, json, type Request, type Response } from 'express';

type Scalar = string | number | boolean;
const isScalar = (v: unknown): v is Scalar => ['string', 'number', 'boolean'].includes(typeof v);
const isFactValue = (v: unknown): boolean => isScalar(v) || (Array.isArray(v) && v.every(isScalar));

export async function createStore(): Promise<Storage> {
  const store = new InMemoryStore();
  await store.open();
  return store;
}

/** GET/PUT/DELETE /api/facts/:path - the answers of a catalog, keyed by item path. */
export function factsRouter(store: Storage): Router {
  const router = Router();
  router.use(json({ limit: '1mb' }));

  router.param('path', (req, res, next, value: string) => {
    if (value.length > 1024 || !validPath.test(value)) {
      res.status(400).json({ error: 'invalid path' });
      return;
    }
    next();
  });

  router.get('/:path', async (req: Request<{ path: string }>, res: Response) => {
    const fact = await store.get(req.params.path);
    if (fact === null) {
      res.status(404).json({ error: 'not found' });
      return;
    }
    res.json(fact.save());
  });

  router.put('/:path', async (req: Request<{ path: string }>, res: Response) => {
    const body = req.body as { value?: unknown; timestamp?: unknown } | undefined;
    if (body === undefined || !isFactValue(body.value)) {
      res
        .status(400)
        .json({
          error: 'expected {"value": string | number | boolean | array, "timestamp"?: number}',
        });
      return;
    }
    const fact = new Fact();
    const timestamp =
      typeof body.timestamp === 'number' && Number.isFinite(body.timestamp)
        ? body.timestamp
        : Date.now();
    fact.setValue(body.value as Scalar, undefined, timestamp);
    await store.set(req.params.path, fact);
    res.status(204).end();
  });

  router.delete('/:path', async (req: Request<{ path: string }>, res: Response) => {
    const deleted = await store.delete(req.params.path);
    res.status(deleted ? 204 : 404).end();
  });

  return router;
}
