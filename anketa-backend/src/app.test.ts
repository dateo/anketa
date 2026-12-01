import { SignJWT, createLocalJWKSet, exportJWK, generateKeyPair } from 'jose';
import request from 'supertest';
import { beforeAll, describe, expect, test } from 'vitest';
import { createApp } from './app';
import { type Config } from './config';
import { createStore } from './facts';

const keycloak = { url: 'https://sso.example.org', realm: 'anketa', clientId: 'anketa-ui' };
const issuer = `${keycloak.url}/realms/${keycloak.realm}`;

const baseConfig: Config = { port: 0, uiDir: '/nonexistent', allowAnonymous: false };

describe('backend', () => {
  let token: string;
  let foreignToken: string;
  let keys: ReturnType<typeof createLocalJWKSet>;

  beforeAll(async () => {
    const { publicKey, privateKey } = await generateKeyPair('RS256');
    const jwk = { ...(await exportJWK(publicKey)), kid: 'k1', alg: 'RS256' };
    keys = createLocalJWKSet({ keys: [jwk] });
    token = await new SignJWT({ preferred_username: 'auditor' })
      .setProtectedHeader({ alg: 'RS256', kid: 'k1' })
      .setIssuer(issuer)
      .setSubject('u1')
      .setIssuedAt()
      .setExpirationTime('5m')
      .sign(privateKey);
    foreignToken = await new SignJWT({})
      .setProtectedHeader({ alg: 'RS256', kid: 'k1' })
      .setIssuer('https://evil.example.org/realms/x')
      .setIssuedAt()
      .setExpirationTime('5m')
      .sign(privateKey);
  });

  test('keycloak settings: 404 without configuration (UI demo mode)', async () => {
    const app = createApp({ config: baseConfig, store: await createStore() });
    await request(app).get('/api/keycloak.json').expect(404);
    await request(app).get('/api/facts/a.b').expect(503);
  });

  test('keycloak settings are published when configured', async () => {
    const app = createApp({
      config: { ...baseConfig, keycloak },
      store: await createStore(),
      keys,
    });
    const res = await request(app).get('/api/keycloak.json').expect(200);
    expect(res.body).toEqual(keycloak);
  });

  test('facts need a valid token from the realm', async () => {
    const app = createApp({
      config: { ...baseConfig, keycloak },
      store: await createStore(),
      keys,
    });
    await request(app).get('/api/facts/bsi2023.index').expect(401);
    await request(app)
      .get('/api/facts/bsi2023.index')
      .set('Authorization', 'Bearer nonsense')
      .expect(401);
    await request(app)
      .get('/api/facts/bsi2023.index')
      .set('Authorization', `Bearer ${foreignToken}`)
      .expect(401);
    await request(app)
      .get('/api/facts/bsi2023.index')
      .set('Authorization', `Bearer ${token}`)
      .expect(404);
  });

  test('facts round trip', async () => {
    const app = createApp({
      config: { ...baseConfig, keycloak },
      store: await createStore(),
      keys,
    });
    const auth = { Authorization: `Bearer ${token}` };
    const path = '/api/facts/bsi2023.index.prozesse.ISMS.anforderungen.ISMS_1';
    await request(app).put(path).set(auth).send({ value: 2, timestamp: 1700000000000 }).expect(204);
    const res = await request(app).get(path).set(auth).expect(200);
    expect(res.body).toEqual({ value: 2, timestamp: 1700000000000 });
    await request(app)
      .put(path)
      .set(auth)
      .send({ value: { nested: true } })
      .expect(400);
    await request(app).put('/api/facts/..%2Fetc').set(auth).send({ value: 1 }).expect(400);
    await request(app).delete(path).set(auth).expect(204);
    await request(app).get(path).set(auth).expect(404);
  });

  test('anonymous mode must be enabled explicitly', async () => {
    const app = createApp({
      config: { ...baseConfig, allowAnonymous: true },
      store: await createStore(),
    });
    await request(app).put('/api/facts/demo.q1').send({ value: 'yes' }).expect(204);
    await request(app).get('/api/facts/demo.q1').expect(200);
  });

  test('health and metrics', async () => {
    const app = createApp({ config: baseConfig, store: await createStore() });
    await request(app).get('/healthz').expect(200);
    const res = await request(app).get('/metrics').expect(200);
    expect(res.text).toContain('http_request_duration_seconds');
    await request(app).get('/api/unknown').expect(404);
  });
});
