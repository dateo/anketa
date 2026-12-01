import * as Sentry from '@sentry/node';
import { readFileSync } from 'node:fs';
import http from 'node:http';
import https from 'node:https';
import { createApp } from './app';
import { configFromEnv } from './config';
import { createStore } from './facts';

const config = configFromEnv();

if (config.sentryDsn !== undefined) {
  Sentry.init({
    dsn: config.sentryDsn,
    environment: process.env.NODE_ENV ?? 'production',
    tracesSampleRate: 0.1,
  });
}

const app = createApp({ config, store: await createStore() });
if (config.sentryDsn !== undefined) {
  Sentry.setupExpressErrorHandler(app);
}

if (config.keycloak === undefined && !config.allowAnonymous) {
  console.warn(
    'KEYCLOAK_URL/KEYCLOAK_REALM/KEYCLOAK_CLIENT_ID are not set: the facts API is closed (set ANKETA_ALLOW_ANONYMOUS=true for a demo)'
  );
}

// TLS is usually terminated by the ingress; TLS_KEY_FILE/TLS_CERT_FILE serve HTTPS directly
const server =
  config.tlsKeyFile !== undefined && config.tlsCertFile !== undefined
    ? https.createServer(
        { key: readFileSync(config.tlsKeyFile), cert: readFileSync(config.tlsCertFile) },
        app
      )
    : http.createServer(app);

server.listen(config.port, () => {
  console.log(`anketa backend listening on port ${config.port}`);
});
