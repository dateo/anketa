---
type: Howto
title: "How do I run the backend?"
description: "Build and start the backend that serves the UI and stores answers, sign in with Keycloak, the settings, TLS, metrics and the Docker image."
tags: [howto, backend, keycloak, docker, configuration]
aliases: [server, api, deployment, docker]
status: stable
timestamp: "2026-12-02T09:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-02T09:00:00Z"}
sources:
  - anketa-backend/src/config.ts
  - anketa-backend/src/app.ts
  - anketa-backend/src/auth.ts
  - anketa-backend/src/facts.ts
  - Dockerfile
---

# How do I run the backend?

Build everything with `npm run build`, then start `node anketa-backend/dist/index.js`. The
backend listens on port 3001, serves the built UI and the answers API. Give it Keycloak settings
for real use; `ANKETA_ALLOW_ANONYMOUS=true` opens the API without sign-in for demos.

```sh
npm run build
ANKETA_ALLOW_ANONYMOUS=true node anketa-backend/dist/index.js
```

Answers are kept in memory for now and are lost on restart.

# Which settings are there?

| Variable | Effect |
| --- | --- |
| `PORT` | port, default 3001 (`SERVER_PORT` is read as a fallback) |
| `KEYCLOAK_URL`, `KEYCLOAK_REALM`, `KEYCLOAK_CLIENT_ID` | all three set: users sign in with Keycloak and `/api/facts` requires their token. Unset: the UI runs in demo mode |
| `ANKETA_ALLOW_ANONYMOUS` | `true` allows `/api/facts` without Keycloak. For demos only; otherwise the API answers 503 |
| `UI_DIR` | directory of the built UI, default `anketa-ui/dist` |
| `SENTRY_DSN` | send errors to Sentry |
| `TLS_KEY_FILE`, `TLS_CERT_FILE` | serve HTTPS directly instead of behind a proxy |

The UI reads `VITE_DEFAULT_CATALOG`, `VITE_SENTRY_DSN` and `VITE_PLANTUML_URL` at build time.
Without `VITE_PLANTUML_URL`, diagrams in texts are shown as code and nothing is sent anywhere.

# Which endpoints does it serve?

| Endpoint | Purpose |
| --- | --- |
| `GET`, `PUT`, `DELETE /api/facts/:path` | read, store and delete the answer for an item path |
| `GET /api/keycloak.json` | the public Keycloak client settings for the UI; 404 puts the UI into demo mode |
| `GET /healthz` | health check |
| `GET /metrics` | Prometheus metrics |
| anything else | the built UI, with `index.html` for client-side routes |

`PUT` takes `{"value": …, "timestamp"?: …}`; the value is a string, number, boolean or an array
of those.

# How do I sign in with Keycloak?

Create a public OpenID Connect client for the UI in your realm, with the backend's address as
redirect URI and web origin. Set `KEYCLOAK_URL` (without `/realms/…`), `KEYCLOAK_REALM` and
`KEYCLOAK_CLIENT_ID`. The UI fetches them from `/api/keycloak.json`, signs the user in, and sends
the access token as `Authorization: Bearer` on every `/api/facts` call. The backend checks the
token against the realm's published keys and its issuer.

# How do I run it in Docker?

```sh
docker build -t anketa .
docker run -p 3001:3001 -e ANKETA_ALLOW_ANONYMOUS=true anketa
```

The image runs as the `node` user, serves the UI from `/app/ui` and has a health check on
`/healthz`. Pass `VITE_SENTRY_DSN` and `VITE_PLANTUML_URL` as build arguments.

# Where to read next

- [Security model](../architecture/security.md): what the token check covers and what demo mode means.
- [Architecture overview](../architecture/overview.md): how UI, backend and library connect.

# Citations

1. `anketa-backend/src/config.ts`: `configFromEnv`, every variable and its default.
2. `anketa-backend/src/app.ts`: the routes, `/api/keycloak.json`, the static UI.
3. `anketa-backend/src/auth.ts`: `requireAuth`, the 401 and 503 answers.
4. `anketa-backend/src/facts.ts`: `factsRouter`, the accepted values and path checks.
5. `Dockerfile`: the build arguments, the runtime image, `USER node`, `HEALTHCHECK`.
