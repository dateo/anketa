---
type: Reference
title: "Repository layout"
description: "What lives where in the repository: the three packages, the catalogs, the BSI generator, the scripts and the docs."
tags: [developer, layout, repository]
status: stable
timestamp: "2026-12-06T12:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-02T09:00:00Z"}
sources:
  - package.json
  - anketa-bsi/README.md
  - .github/
---

# Repository layout

| Path | Contents |
| --- | --- |
| `anketa-core/src/` | the library: `base/` (items, facts, evaluators, hierarchy), `runtime/` (formula parser, `ExecutionContext`), `validation/`, `i18n/`, `storage/`, `complex/` (Link, User, Location), one file per question type, `catalog_loader.ts` |
| `anketa-ui/src/` | the web UI: `App.tsx` (the frame), `catalogs.ts`, `auth/` (Keycloak), `common/` (the frame's texts in two languages), `components/` (contents tree, cards per item type, question editors, icons, Mermaid and PlantUML plugins), `theme/` (the dateo tokens and the UI's styles) |
| `anketa-ui/public/` | the favicon, the web app manifest, the sidebar wordmark and the IBM Plex fonts |
| `anketa-backend/src/` | the backend: `app.ts` (routes), `auth.ts`, `facts.ts`, `config.ts`, `metrics.ts`, `index.ts` |
| `catalogs/` | catalogs as YAML (`bsi2023.yml`) |
| `anketa-bsi/` | `create_catalog.py`, the bundled `simplify_docx/` (Microsoft, MIT) and `XML_Kompendium_2023.xml`; the BSI Word files are downloaded, not committed ([How do I rebuild the BSI catalog?](../how-to/rebuild-the-bsi-catalog.md)) |
| `scripts/` | `check-attribution.sh`, `hooks/` (pre-commit, commit-msg), `brand/` (the logo generator), `screenshots.cjs` (the UI screenshots), `github-settings.sh` (applies `.github/about.json` and `.github/rulesets/main.json`) |
| `docs/` | this documentation, an OKF bundle; `images/brand/` holds the anketa mark, `images/screenshots/` the pictures of the web UI |
| `Dockerfile`, `.github/workflows/`, `.gitlab-ci.yml`, `renovate.json` | image, CI and dependency updates |
| `.github/about.json`, `.github/rulesets/`, `.github/ISSUE_TEMPLATE/` | the GitHub description and topics, the branch ruleset, the bug report form |
| `SECURITY.md`, `CONTRIBUTING.md`, `security-insights.yml` | how to report a vulnerability, how to contribute, the project's Security Insights |
| `LICENSE`, `NOTICE` | the Apache-2.0 licence, and the third-party notices (MIT) for the bundled Simplify-Docx and for the JSEP evaluation code in `anketa-core/src/runtime/parser.ts`; `anketa-core/` keeps copies of both for the npm package |

# Citations

1. `package.json`: the workspaces and scripts.
2. `anketa-bsi/README.md`, `anketa-bsi/simplify_docx/LICENSE`: the BSI generator and its bundled library.
3. `.github/`: workflows, profile, ruleset and issue form.
4. `NOTICE`, `SECURITY.md`, `CONTRIBUTING.md`, `security-insights.yml`: the files at the root.
