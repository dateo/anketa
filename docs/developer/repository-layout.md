---
type: Reference
title: "Repository layout"
description: "What lives where in the repository: the three packages, the catalogs, the BSI generator, the scripts and the docs."
tags: [developer, layout, repository]
status: stable
timestamp: "2026-12-02T09:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-02T09:00:00Z"}
sources:
  - package.json
---

# Repository layout

| Path | Contents |
| --- | --- |
| `anketa-core/src/` | the library: `base/` (items, facts, evaluators, hierarchy), `runtime/` (formula parser, `ExecutionContext`), `validation/`, `i18n/`, `storage/`, `complex/` (Link, User, Location), one file per question type, `catalog_loader.ts` |
| `anketa-ui/src/` | the web UI: `App.tsx`, `catalogs.ts`, `auth/` (Keycloak), `components/` (catalog tree, cards per item type, question editors, Mermaid and PlantUML plugins) |
| `anketa-ui/public/` | the favicon and the web app manifest |
| `anketa-backend/src/` | the backend: `app.ts` (routes), `auth.ts`, `facts.ts`, `config.ts`, `metrics.ts`, `index.ts` |
| `catalogs/` | catalogs as YAML (`bsi2023.yml`) |
| `anketa-bsi/` | `create_catalog.py` and its BSI sources |
| `data/` | BSI source material as published (Word edition 2023 with the original file names, checklists 2019); `anketa-bsi/` holds the sanitised copies the script reads |
| `questions.json` | an ISO/IEC 27001 question list (groups, maturity formulas, German and English), not loaded by the code yet |
| `scripts/` | `check-attribution.sh`, `hooks/` (pre-commit, commit-msg), `brand/` (the logo generator) |
| `docs/` | this documentation, an OKF bundle; `images/brand/` holds the anketa mark |
| `Dockerfile`, `.github/`, `.gitlab-ci.yml`, `renovate.json` | image, CI and dependency updates |
