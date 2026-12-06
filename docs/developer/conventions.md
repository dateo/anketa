---
type: Reference
title: "Conventions"
description: "The rules anketa's code and docs follow: dependencies, security, the dateo Design System, commit messages without tooling attribution, and the documentation format."
tags: [developer, conventions, security, design, docs]
status: stable
timestamp: "2026-12-06T12:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-02T09:00:00Z"}
---

# Conventions

# How are dependencies chosen and pinned?

- Choose releases that are at least two weeks old; Renovate proposes updates (`renovate.json`).
- `package-lock.json` is committed; CI installs with `npm ci` and fails on known high-severity
  vulnerabilities in production dependencies.

# Which security rules must every change keep?

- The facts API stays closed without Keycloak unless `ANKETA_ALLOW_ANONYMOUS=true` is set.
- Formulas are never run as JavaScript; new syntax goes into anketa's own evaluator.
- Nothing is sent to a third party unless a setting names it (Sentry, PlantUML).
- Secrets never go into Git, logs or test fixtures.

# Which design rules apply?

anketa follows the **dateo Design System**: its tokens, IBM Plex Sans and Mono, its wording and
components. The web UI's frame is the system's AppShell (dark sidebar, top bar, page), the
contents are a TreeList, Likert tables look like its DataTable, and questions follow its
FormField: label above, help or error below, "(optional)" on optional questions instead of a
mark on required ones. OUI still renders the form controls; `anketa-ui/src/theme/app.css` maps
them onto the tokens. Use tokens only, never raw colours or sizes
([Developer guide](developer-guide.md#how-is-the-web-ui-styled)). The anketa mark and its rules
are on the [Brand](brand.md) page; use the files in `docs/images/brand/`, never redraw or retype
them.

# What may a commit message say?

What changed and why. No co-author trailers for tools, no generator notes, no tool names:
the hooks and CI reject them ([Developer guide](developer-guide.md#how-do-i-set-up-the-commit-hooks)).
The same holds for pull and merge request texts and for every tracked file.

# How are the docs written?

- English, plain words, question-shaped headings with the answer first; every section stands
  on its own.
- The `docs/` folder is an [OKF](https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md)
  bundle: every page has YAML frontmatter with `type`, `title`, `description`, `tags`, `status`,
  `timestamp` and `generated` (`by: docs-agent/<n>` for agent-written pages, `human:<id>` for
  people); code-derived pages list `sources` and end with `# Citations`.
- `index.md` files list the pages (only the root one has frontmatter); `log.md` records changes
  under `## YYYY-MM-DD` headings, newest first.
- Diagrams are Mermaid code blocks. Links are relative.
- `README.md` stays plain Markdown without frontmatter and links into `docs/`.
