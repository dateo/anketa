---
type: Reference
title: "Developer guide"
description: "The workspaces, the scripts for tests, lint, types and formatting, the commit hooks, CI on GitHub and GitLab, and how to try a change."
tags: [developer, build, test, ci, hooks]
status: stable
timestamp: "2026-12-08T12:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-02T09:00:00Z"}
sources:
  - package.json
  - vitest.config.ts
  - eslint.config.js
  - .github/workflows/ci.yml
  - .gitlab-ci.yml
  - scripts/check-attribution.sh
  - scripts/hooks/pre-commit
  - scripts/hooks/commit-msg
  - anketa-ui/src/oui_icons.ts
  - anketa-ui/package.json
  - anketa-ui/src/theme/app.css
  - scripts/screenshots.cjs
---

# Developer guide

anketa is one npm workspace (`anketa-core`, `anketa-ui`, `anketa-backend`) on Node.js 22.12 or
newer. `npm ci` installs everything; `npm run check` runs what CI runs.

# Which scripts are there?

| Command | What it does |
| --- | --- |
| `npm run dev` | the UI with Vite on port 3000, `/api` forwarded to port 3001 |
| `npm run build` | builds every package (UI into `anketa-ui/dist`, backend into `anketa-backend/dist`) |
| `npm test` | Vitest over all packages; `npm run test:watch` keeps it running |
| `npm run lint`, `lint:fix` | ESLint 10 flat config |
| `npm run typecheck` | TypeScript in every package |
| `npm run format`, `format:check` | Prettier |
| `npm run check` | format check, lint, types and tests, as in CI |
| `npm run check:attribution` | the tree and every commit message are free of tooling attribution |
| `npm run hooks` | activates the commit hooks for this clone |

# How do I set up the commit hooks?

Run `npm run hooks` once per clone (`git config core.hooksPath scripts/hooks`).

- `commit-msg` rejects a message that credits a tool or a generator: co-author trailers,
  generator notes, and names of the tools themselves.
- `pre-commit` rejects added lines and new file names with the same, environment files, and
  lines that look like a private key or a provider token.

Both use `scripts/check-attribution.sh`, which CI runs too (`commits HEAD`, `tree`, and the
pull or merge request's title and description). A commit message describes the change and
nothing else: a short subject (`area: what changed`), then why and how in plain sentences.

# What does CI check?

GitHub Actions (`.github/workflows/ci.yml`) and the GitLab staging pipeline (`.gitlab-ci.yml`)
run the same checks: attribution, `npm run check` (GitHub on Node 22 and 24), the build, `npm
audit --omit=dev --audit-level=high`, the BSI generator compiles, and on GitHub the Docker image.
A push mirror publishes GitLab to GitHub.

# How do I try a change?

Run the UI against the backend: `npm run build`, start
`ANKETA_ALLOW_ANONYMOUS=true node anketa-backend/dist/index.js`, then `npm run dev` in a second
terminal. `?catalog=test` opens the test catalog with every question type. For the library
alone, the tests next to each source file (`*.test.ts`) are the quickest loop.

# Why does the UI register OUI's icons itself?

OUI loads each icon on first use with `import('./assets/' + name + '.js')`. Vite bundles OUI
into one file, so that relative path points nowhere: the requests end in 404 and the icons
stay empty. `anketa-ui/src/oui_icons.ts` registers the icons the UI needs up front with OUI's
`appendIconComponentCache`, in both of OUI's icon caches (`EuiIcon` and `OuiIcon`). When
a component shows an empty icon, add its type there; `oui_icons.test.tsx` fails when an
`iconType="…"` in the UI's own code is missing. The UI imports OUI's `eui_theme_light.css`,
because OUI's components render the `euiXxx` class names that this theme styles.

# How is the web UI styled?

With the dateo Design System, in two stylesheets that `src/index.tsx` imports after OUI's
theme:

- `@dateo/tokens/tokens.css` (npm package, exact version in `anketa-ui/package.json`): the
  system's tokens (colours, spacing, radii, sizes, type, motion) and the IBM Plex fonts (SIL OFL
  1.1), which Vite bundles from the package; nothing loads from a third-party host. Never copy
  tokens into this repository: a token changes in the design system and arrives with a new
  package version.
- `anketa-ui/src/theme/app.css`: the AppShell, the TreeList in the sidebar, cards, banners, the
  Likert table and the scale of radio pills, and the rules that put OUI's controls (fields,
  selects, combo boxes, radios, buttons, the Markdown editor) onto the tokens.

The frame's few words are in `anketa-ui/src/common/ui_text.ts`, in German and English;
everything else comes from the catalog. Icons are Lucide, inlined in
`anketa-ui/src/components/icons.tsx`. The layout has two breakpoints: below 1024 pixels the
sidebar becomes a drawer behind a menu button, below 640 pixels fields and Likert answers stack.

# How do I retake the screenshots?

`scripts/screenshots.cjs` takes every picture in `docs/images/screenshots/` in demo mode, with
made-up names and answers, at fixed sizes (1440 x 900, 944 wide, a 390 x 844 phone at twice the
pixel density). The same files serve the dateo website.

```sh
npm run dev                                # in a second terminal
npm install --no-save playwright-core
node scripts/screenshots.cjs docs/images/screenshots            # all of them
node scripts/screenshots.cjs docs/images/screenshots anketa-phone  # one
```

It needs Chrome or Chromium (`CHROME=/path/to/chrome`); `ANKETA_URL` points it at another
address. Retake them after every change to the UI that shows.

# Citations

1. `package.json`: the scripts.
2. `scripts/check-attribution.sh`, `scripts/hooks/`: the checks.
3. `.github/workflows/ci.yml`, `.gitlab-ci.yml`: CI.
4. `anketa-ui/src/oui_icons.ts`: the registered icons.
