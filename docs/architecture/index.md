# Architecture

How anketa is built: the packages, the catalog model, formulas, the backend and security.

* [Architecture overview](overview.md) - The three packages and how they connect: anketa-core with the catalog model, the web UI and the backend, demo mode and signed-in mode.
* [Catalog model](catalog-model.md) - The tree of a catalog: item types, ids and paths, question types, validators, translations, facts and how a catalog is loaded and saved.
* [Formulas](formulas.md) - How a formula in braces is parsed with jsep, what it may read, how it is evaluated in dependency order, and why it never runs as JavaScript.
* [Security model](security.md) - Keycloak tokens on the facts API, demo mode and ANKETA_ALLOW_ANONYMOUS, input checks, formulas without code execution, PlantUML and Sentry as the only outbound calls.
