<img src="docs/logo.svg" alt="" width="96" align="right">

# anketa

**anketa** turns questionnaires and audit catalogs into data: a catalog describes
sections, questions, options, validators and formulas in YAML, the answers are stored
as _facts_, and formulas decide what is shown, required or derived from other answers.

It is a TypeScript monorepo: a core library, a web UI and a small backend. The demo and
the integration test is the **BSI IT-Grundschutz-Kompendium 2023**, about 440 modules whose
requirements appear once the index says they apply.

## The name

_Anketa_ (анкета) is the word for a questionnaire or a form to fill in in Russian,
Bulgarian, Serbian and Ukrainian (in Czech and Polish it is a survey, _ankieta_). It
comes from the French _enquête_, an inquiry.

Both meanings are the job: a form someone fills in, question by question, and an inquiry
that ends in an assessment.

## What is in it

| Package          | Does                                                                              |
| ---------------- | --------------------------------------------------------------------------------- |
| `anketa-core`    | the catalog model, questions, validation, translations and formula evaluation     |
| `anketa-ui`      | the web UI (React with OpenSearch OUI, built with Vite)                            |
| `anketa-backend` | the API for answers (`/api/facts`), Keycloak sign-in settings, metrics; serves the UI |
| `catalogs/`      | the catalogs as YAML                                                              |
| `anketa-bsi`     | the Python generator that builds `catalogs/bsi2023.yml` from the Kompendium       |

## Catalogs

A catalog is a tree of sections (volume, chapter, sub-chapter), groups, rows and
matrices with questions as leaves. Every item has an id (letters, digits, single `-` or
`_`, at most 36 characters) and is addressed by its dotted path, such as
`index.prozesse.ISMS.anforderungen.ISMS_1`.

| Question type | Holds                                                                                  |
| ------------- | -------------------------------------------------------------------------------------- |
| open          | text, checked by validators: e-mail, name, URL, IPv4, CIDR, private networks, VLAN, MAC, phone, markdown |
| numeric, date | a number or a date, with limits                                                        |
| options       | one choice; Likert scales and yes/no are options too                                    |
| multi-select  | several choices                                                                         |
| suggestions   | free text with proposals                                                               |
| complex       | structured values: links, users, locations                                             |

Texts and options are translation keys with messages per language. The UI switches
between German and English and falls back to the default language.

Formulas are written in braces, for example
`visible: '{index.prozesse.ISMS.anforderungen.ISMS_1.value > 0}'`. They are
JavaScript-like expressions, parsed with [jsep](https://github.com/EricSmekens/jsep)
and interpreted, never run as code: they read answers (`<path>.value`) but cannot reach
prototypes or globals. They are evaluated in dependency order across the catalog.

`catalogFromYaml(text)` from `anketa-core` loads a catalog; `catalog.save()` gives the
same structure back.

## Quick start

Node.js 22.12 or newer (`.nvmrc` says 24):

```sh
npm ci
npm run dev        # http://localhost:3000 opens the BSI 2023 catalog
```

Without a backend the UI runs as an anonymous **demo**: nobody signs in and the answers
stay in the browser. `?catalog=test` opens the small built-in test catalog.

### The backend

```sh
npm run build
ANKETA_ALLOW_ANONYMOUS=true node anketa-backend/dist/index.js   # http://localhost:3001
```

| Variable                                               | Meaning                                                                                  |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| `PORT`                                                 | port, 3001 by default                                                                    |
| `KEYCLOAK_URL`, `KEYCLOAK_REALM`, `KEYCLOAK_CLIENT_ID` | sign-in for the UI and the bearer-token check for `/api/facts`; unset means demo mode     |
| `ANKETA_ALLOW_ANONYMOUS`                               | `true` opens `/api/facts` without Keycloak, for demos only; otherwise it answers 503      |
| `UI_DIR`                                               | the built UI to serve, `anketa-ui/dist` by default                                       |
| `SENTRY_DSN`                                           | optional error reporting                                                                 |
| `TLS_KEY_FILE`, `TLS_CERT_FILE`                        | serve HTTPS directly; usually TLS ends at the ingress                                    |

Endpoints: `GET`/`PUT`/`DELETE /api/facts/:path`, `GET /api/keycloak.json`,
`GET /healthz` and `GET /metrics` for Prometheus. During `npm run dev` the UI forwards
`/api` to `ANKETA_BACKEND_URL` (`http://localhost:3001` by default).

The UI build reads `VITE_SENTRY_DSN` (optional), `VITE_DEFAULT_CATALOG` and
`VITE_PLANTUML_URL`. Without a PlantUML server, `plantuml` code blocks stay code, so no
content leaves the browser.

### Docker

```sh
docker build -t anketa .
docker run -p 3001:3001 -e ANKETA_ALLOW_ANONYMOUS=true anketa
```

### Regenerating the BSI catalog

```sh
cd anketa-bsi
pip install -r requirements.txt
python create_catalog.py      # writes ../catalogs/bsi2023.yml
```

## Development

```sh
npm test           # Vitest, all packages
npm run lint       # ESLint
npm run typecheck  # tsc, all packages
npm run format     # Prettier
npm run check      # format check, lint, typecheck and tests, as CI runs them
```

On GitHub, `.github/workflows/ci.yml` runs the checks on Node 22 and 24 for every push
and pull request, builds the UI and the backend, audits the production dependencies,
compiles the catalog generator and builds the Docker image.

## Status

Early. Working:

- the catalog model with sections, matrices, questions, validators and translations
- formula evaluation in dependency order, without running catalog code
- the BSI 2023 catalog: loading, lossless round trip, visibility of modules by the index
- the web UI with the catalog tree, editors for every question type, German and English
- the demo mode without a backend; answers kept in the browser
- the backend API for answers with Keycloak tokens, health and metrics

Next:

- a persistent store for answers (the backend keeps them in memory)
- the UI saving to the backend instead of the browser
- catalogs for further standards (ISO/IEC 27001, TISAX)
- tracking maturity, protection requirements, responsibilities and roles
- assets, document links with versions and validity, and risk management

## License

[Apache License 2.0](LICENSE)
