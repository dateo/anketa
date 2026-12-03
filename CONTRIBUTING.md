# Contributing to anketa

Thank you for helping. Bug reports, fixes, new question types, catalogs and
documentation are all welcome.

## Reporting a bug

Open an issue with the **Bug report** template
(<https://github.com/dateo/anketa/issues/new?template=bug_report.yml>). It asks
for what makes a report useful:

- the version or commit, and the part: `@dateo/anketa-core`, the web UI, the
  backend or the Docker image;
- how you ran it (`npm run dev`, the backend, Docker), the Node.js version and
  the browser;
- the catalog and the item path, for example
  `index.prozesse.ISMS.anforderungen.ISMS_1`;
- what happened and what you expected; the error from the browser console or
  the backend log.

Security problems are not reported in public issues: see
[SECURITY.md](SECURITY.md). They go to a private GitHub security advisory.

## Proposing a change

1. For anything larger than a fix, open an issue first and describe the
   problem and the approach; that saves work on both sides.
2. Fork the repository and work on a branch. `main` only changes through pull
   requests.
3. Set up the hooks once: `npm run hooks`. They reject tooling attribution,
   environment files and lines that look like a key or token.
4. Build and test as described in the
   [developer guide](docs/developer/developer-guide.md): `npm run check` must
   pass; new behaviour comes with tests next to the source file (`*.test.ts`).
5. Update the documentation the change affects (`README.md`, `docs/`), and add
   a line to [docs/log.md](docs/log.md) when you change the docs.
6. Open a pull request against `main`. CI must pass; a maintainer reviews every
   pull request before it is merged.

## Rules for changes

- **Commit messages**: a short subject `area: what changed`, then why and how
  in plain sentences. Messages, pull request texts and files describe the work
  only; the hooks and CI reject notes or trailers that credit a tool
  ([conventions](docs/developer/conventions.md)).
- **Formulas never run as JavaScript**; new syntax goes into anketa's own
  evaluator.
- **No new dependencies** without discussing them in an issue first.
- **No secrets** in the repository: credentials come from the environment.
- **BSI sources** are downloaded, not committed; see
  [How do I rebuild the BSI catalog?](docs/how-to/rebuild-the-bsi-catalog.md).
- **License**: anketa is licensed under the Apache License 2.0
  ([LICENSE](LICENSE)). By contributing you agree that your contribution is
  licensed under it.
