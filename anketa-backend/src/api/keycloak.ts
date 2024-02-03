import { type Request, type Response } from 'express'

export function routeApiKeycloak (req: Request, res: Response): void {
  const KEYCLOAK_URL = process.env.KEYCLOAK_URL ?? 'https://keycloak.dateo.io/auth'
  const KEYCLOAK_REALM = process.env.KEYCLOAK_REALM ?? 'exanio'
  const KEYCLOAK_CLIENT_ID = process.env.KEYCLOAK_CLIENT_ID ?? 'anketa'
  res.json({
    url: KEYCLOAK_URL,
    realm: KEYCLOAK_REALM,
    clientId: KEYCLOAK_CLIENT_ID
  })
}
