import { type NextFunction, type Request, type Response } from 'express';
import { createRemoteJWKSet, jwtVerify, type JWTPayload, type JWTVerifyGetKey } from 'jose';
import { type Config } from './config';

declare module 'express-serve-static-core' {
  interface Request {
    user?: JWTPayload;
  }
}

/**
 * Requires a Keycloak access token (Authorization: Bearer ...), verified
 * against the realm's published keys and issuer. Without Keycloak settings
 * the API is closed unless ANKETA_ALLOW_ANONYMOUS=true.
 */
export function requireAuth(config: Config, keys?: JWTVerifyGetKey) {
  const kc = config.keycloak;
  const issuer = kc !== undefined ? `${kc.url}/realms/${kc.realm}` : undefined;
  const jwks =
    keys ??
    (issuer !== undefined
      ? createRemoteJWKSet(new URL(`${issuer}/protocol/openid-connect/certs`))
      : undefined);

  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    if (issuer === undefined || jwks === undefined) {
      if (config.allowAnonymous) {
        next();
      } else {
        res.status(503).json({ error: 'authentication is not configured' });
      }
      return;
    }
    const header = req.headers.authorization ?? '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : undefined;
    if (token === undefined) {
      res.status(401).set('WWW-Authenticate', 'Bearer').json({ error: 'missing bearer token' });
      return;
    }
    try {
      const { payload } = await jwtVerify(token, jwks, { issuer });
      req.user = payload;
      next();
    } catch {
      res
        .status(401)
        .set('WWW-Authenticate', 'Bearer error="invalid_token"')
        .json({ error: 'invalid token' });
    }
  };
}
