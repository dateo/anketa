---
type: Concept
title: "Architecture overview"
description: "The three packages and how they connect: anketa-core with the catalog model, the web UI and the backend, demo mode and signed-in mode."
tags: [architecture, overview, packages]
status: stable
timestamp: "2026-12-02T09:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-02T09:00:00Z"}
sources:
  - package.json
  - anketa-core/src/index.ts
  - anketa-ui/src/App.tsx
  - anketa-ui/src/catalogs.ts
  - anketa-backend/src/app.ts
  - Dockerfile
---

# Architecture overview

anketa is one npm workspace with three packages. `anketa-core` holds the catalog model and runs
everything a questionnaire needs: the tree, the questions, validation, translations and formulas.
`anketa-ui` draws a catalog and edits its answers in the browser. `anketa-backend` serves the UI,
hands it the sign-in settings and stores answers.

# What runs where?

```mermaid
flowchart LR
  yaml["catalogs/*.yml"] --> ui
  subgraph browser["Browser"]
    ui["anketa-ui<br/>React, OUI, Vite"] --> core1["anketa-core<br/>catalog model, formulas"]
  end
  ui -- "GET /api/keycloak.json" --> be
  ui -- "Bearer token<br/>/api/facts/:path" --> be["anketa-backend<br/>Express"]
  be --> core2["anketa-core<br/>Fact, Storage"]
  be --> mem[("InMemoryStore")]
  ui -. "sign-in" .-> kc["Keycloak"]
  be -. "realm keys" .-> kc
  bsi["anketa-bsi<br/>create_catalog.py"] --> yaml
```

- **anketa-core** has no runtime I/O. It loads a catalog from YAML or an object
  (`catalogFromYaml`), keeps each answer as a `Fact`, evaluates formulas in an
  `ExecutionContext` and validates answers. The UI and the backend both import it; the backend
  bundles it into its `dist`.
- **anketa-ui** loads the catalogs on demand (the 5 MB BSI catalog is its own chunk), shows the
  tree on the left and the current section's cards on the right, and switches between German and
  English.
- **anketa-backend** is an Express app: `/api/facts/:path` behind the token check,
  `/api/keycloak.json`, `/healthz`, `/metrics` and the built UI.
- **anketa-bsi** is a Python script, not part of the runtime; it builds `catalogs/bsi2023.yml`.

# What are demo mode and signed-in mode?

The UI asks the backend for `/api/keycloak.json`. A 404 or no backend at all means **demo mode**:
no sign-in, answers in the browser only, and a notice says so. With Keycloak settings the UI
signs the user in and sends the access token with every facts call.

# Where are answers stored?

In the backend's `InMemoryStore`, keyed by item path; they are lost on restart. A database is
planned. Saving answers from the UI to the backend is also still to come.

# Where to read next

- [Catalog model](catalog-model.md) and [Formulas](formulas.md): what anketa-core does.
- [Security model](security.md): tokens, demo mode, formulas without code execution.

# Citations

1. `package.json`: the workspaces.
2. `anketa-core/src/index.ts`: the public API.
3. `anketa-ui/src/catalogs.ts`: on-demand catalog loading.
4. `anketa-ui/src/App.tsx`: the page, demo notice and language switch.
5. `anketa-backend/src/app.ts`: the routes.
