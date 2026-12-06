---
type: Howto
title: "How do I try anketa?"
description: "Install the dependencies, start the web UI in demo mode, open the BSI or the test catalog, and switch the language."
tags: [howto, getting-started, demo, ui]
aliases: [quick start, demo mode, try it]
status: stable
timestamp: "2026-12-06T12:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-02T09:00:00Z"}
sources:
  - package.json
  - anketa-ui/src/App.tsx
  - anketa-ui/src/catalogs.ts
  - anketa-ui/vite.config.ts
---

# How do I try anketa?

Install the dependencies with `npm ci` and start the web UI with `npm run dev`. Open
http://localhost:3000: the BSI catalog loads in demo mode, without sign-in, and your answers stay
in this browser.

# What do I need?

Node.js 22.12 or newer (`.nvmrc` names the version CI uses) and npm. Nothing else: the demo needs
no backend, no database and no Keycloak.

# How do I start it?

```sh
npm ci
npm run dev
```

`npm run dev` starts Vite for `anketa-ui` on port 3000. It forwards `/api` to
`http://localhost:3001`; when no backend answers there, the UI shows the **Demo mode** notice and
keeps answers in the browser only.

# Which catalog opens?

The BSI IT-Grundschutz-Kompendium 2023 (`bsi2023`), on its index. There you answer which of
the 111 modules apply to you; only those modules appear afterwards. The sidebar on the left
switches to the small test catalog, which shows every question type, and lists the contents of
the open catalog; `?catalog=test` in the address does the same. `VITE_DEFAULT_CATALOG` changes
the catalog that opens first at build time.

![The BSI catalog in demo mode: the sidebar with the catalogs and the contents, the top bar, and the index.](../images/screenshots/anketa-index.png)

# How do I switch the language?

Use the language switch at the right of the top bar: Deutsch and English. A catalog carries one
text per language for titles and option labels; the BSI catalog is German only.

# Where to read next

- The [user guide](../user-guide/) for working in the UI: the screen, the BSI index, assessing
  requirements, answering questions, phones.
- [Run the backend](run-the-backend.md) to store answers on a server and sign in with Keycloak.
- [Write a catalog](write-a-catalog.md) to build your own questionnaire.
- [Architecture overview](../architecture/overview.md) for how the parts fit together.

# Citations

1. `package.json`: the `dev` script and the Node.js engine.
2. `anketa-ui/src/catalogs.ts`: `CATALOGS`, `DEFAULT_CATALOG_ID`, `initialCatalogId`.
3. `anketa-ui/src/App.tsx`: `DemoNotice`, the sidebar with the catalogs, the language switch.
4. `anketa-ui/vite.config.ts`: port 3000 and the `/api` proxy (`ANKETA_BACKEND_URL`).
