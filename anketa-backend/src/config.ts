import path from 'node:path';

export interface KeycloakSettings {
  url: string;
  realm: string;
  clientId: string;
}

export interface Config {
  port: number;
  /** directory of the built UI (anketa-ui/dist) */
  uiDir: string;
  /** when unset the UI runs as an anonymous demo and the facts API needs allowAnonymous */
  keycloak?: KeycloakSettings;
  /** serve the facts API without authentication (demo/development only) */
  allowAnonymous: boolean;
  sentryDsn?: string;
  tlsKeyFile?: string;
  tlsCertFile?: string;
}

const nonEmpty = (v: string | undefined): string | undefined =>
  v !== undefined && v.trim() !== '' ? v.trim() : undefined;

export function configFromEnv(env: NodeJS.ProcessEnv = process.env): Config {
  const url = nonEmpty(env.KEYCLOAK_URL);
  const realm = nonEmpty(env.KEYCLOAK_REALM);
  const clientId = nonEmpty(env.KEYCLOAK_CLIENT_ID);
  return {
    port: Number.parseInt(env.PORT ?? env.SERVER_PORT ?? '3001', 10),
    uiDir: nonEmpty(env.UI_DIR) ?? path.resolve(import.meta.dirname, '../../anketa-ui/dist'),
    keycloak:
      url !== undefined && realm !== undefined && clientId !== undefined
        ? { url: url.replace(/\/$/, ''), realm, clientId }
        : undefined,
    allowAnonymous: env.ANKETA_ALLOW_ANONYMOUS === 'true',
    sentryDsn: nonEmpty(env.SENTRY_DSN),
    tlsKeyFile: nonEmpty(env.TLS_KEY_FILE),
    tlsCertFile: nonEmpty(env.TLS_CERT_FILE),
  };
}
