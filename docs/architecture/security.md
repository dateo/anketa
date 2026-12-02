---
type: Concept
title: "Security model"
description: "Keycloak tokens on the facts API, demo mode and ANKETA_ALLOW_ANONYMOUS, input checks, formulas without code execution, PlantUML and Sentry as the only outbound calls."
tags: [architecture, security, keycloak, auth]
status: stable
timestamp: "2026-12-02T09:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-02T09:00:00Z"}
sources:
  - anketa-backend/src/auth.ts
  - anketa-backend/src/facts.ts
  - anketa-backend/src/app.ts
  - anketa-core/src/runtime/parser.ts
  - anketa-ui/src/components/markdown_text/index.tsx
  - Dockerfile
---

# Security model

Answers to an audit catalog describe an organisation's weak points, so the facts API is closed by
default: it needs a Keycloak access token, or an explicit `ANKETA_ALLOW_ANONYMOUS=true` for a
demo. Without either it answers 503.

# How is a request checked?

`requireAuth` reads `Authorization: Bearer`, verifies the token's signature against the realm's
published keys (JWKS) and its issuer (`<KEYCLOAK_URL>/realms/<realm>`). A missing token gets 401
with `WWW-Authenticate: Bearer`, an invalid one 401 with `error="invalid_token"`. Roles are not
checked yet: every user of the realm who may use the client can read and write every answer.

# What does the API accept?

Paths must match `validPath` and be at most 1,024 characters; bodies are JSON up to 1 MB; a
value must be a string, number, boolean or an array of those. Anything else is 400.

# Can a catalog run code?

No. Formulas are parsed with jsep and evaluated by anketa's own evaluator, which reaches only
the answers and properties it is given and refuses `constructor`, `prototype` and `__proto__`.
Catalog texts are Markdown, rendered by OUI's Markdown component with anketa's Mermaid and PlantUML plugins.

# What leaves the system?

Only what you configure: errors to Sentry (`SENTRY_DSN`, `VITE_SENTRY_DSN`) and diagrams in
texts to a PlantUML server (`VITE_PLANTUML_URL`). Without them nothing is sent anywhere.

# How does it run?

The Docker image runs as the unprivileged `node` user with production dependencies only. The
backend sets no `X-Powered-By`; TLS is served directly with `TLS_KEY_FILE` and `TLS_CERT_FILE`
or by a proxy in front.

# Citations

1. `anketa-backend/src/auth.ts`: `requireAuth`.
2. `anketa-backend/src/facts.ts`: path and value checks.
3. `anketa-core/src/runtime/parser.ts`: `forbiddenMember`, identifier lookup.
4. `Dockerfile`: `USER node`, `npm ci --omit=dev`.
