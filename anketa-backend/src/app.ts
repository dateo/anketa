import express, { type Express } from 'express';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { type Storage } from '@dateo/anketa-core';
import { type JWTVerifyGetKey } from 'jose';
import { requireAuth } from './auth';
import { type Config } from './config';
import { factsRouter } from './facts';
import { createMetrics } from './metrics';

export interface AppOptions {
  config: Config;
  store: Storage;
  /** token verification keys; tests pass a local key set */
  keys?: JWTVerifyGetKey;
}

export function createApp({ config, store, keys }: AppOptions): Express {
  const app = express();
  app.disable('x-powered-by');
  const metrics = createMetrics();
  app.use(metrics.middleware);

  app.get('/healthz', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/metrics', async (_req, res) => {
    res.set('Content-Type', metrics.registry.contentType);
    res.send(await metrics.registry.metrics());
  });

  // public Keycloak client settings for the UI; 404 puts the UI into demo mode
  app.get('/api/keycloak.json', (_req, res) => {
    if (config.keycloak === undefined) {
      res.status(404).json({ error: 'keycloak is not configured' });
      return;
    }
    res.json(config.keycloak);
  });

  app.use('/api/facts', requireAuth(config, keys), factsRouter(store));

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'not found' });
  });

  if (existsSync(config.uiDir)) {
    app.use(express.static(config.uiDir, { index: 'index.html', maxAge: '1h' }));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(config.uiDir, 'index.html'));
    });
  }

  return app;
}
