# anketa

Questionnaires and audit catalogs as data: catalogs (sections, matrices, questions,
options, validators, formulas) are described in YAML, answers are stored as _facts_,
and formulas decide what is visible, required or derived.

The demo and integration case is the **BSI IT-Grundschutz-Kompendium 2023**
(`catalogs/bsi2023.yml`): ~440 modules whose sections appear depending on the answers
in the index.

| Package          | What it is                                                                 |
| ---------------- | -------------------------------------------------------------------------- |
| `anketa-core`    | catalog model, questions, validation, i18n, formula evaluation (TypeScript) |
| `anketa-ui`      | web UI (React 16 + OpenSearch OUI, built with Vite)                         |
| `anketa-backend` | API for answers (`/api/facts`), Keycloak settings, metrics; serves the UI   |
| `catalogs/`      | the catalogs as YAML                                                        |
| `anketa-bsi`, `anketa-isms` | Python generators that produce the catalogs from source documents |

## Quick start

Requirements: Node.js 22.12 or newer (`.nvmrc`: 24).

```bash
npm ci
npm run dev        # http://localhost:3000 – opens the BSI 2023 catalog
```

Without a backend the UI runs as an anonymous **demo**: no sign-in, answers are kept in the
browser. Pick another catalog with `?catalog=isms` or `?catalog=test`.

```bash
npm test           # all packages (Vitest)
npm run lint       # ESLint
npm run typecheck  # tsc for all packages
npm run format     # Prettier
npm run build      # UI to anketa-ui/dist, backend to anketa-backend/dist
npm run check      # format check, lint, typecheck and tests, as in CI
```

## Running the backend

```bash
npm run build
ANKETA_ALLOW_ANONYMOUS=true node anketa-backend/dist/index.js   # http://localhost:3001
```

| Variable                                                | Meaning                                                                                       |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `PORT`                                                  | port (default 3001)                                                                           |
| `KEYCLOAK_URL`, `KEYCLOAK_REALM`, `KEYCLOAK_CLIENT_ID`  | sign-in for the UI and bearer-token check for `/api/facts`; unset = UI demo mode              |
| `ANKETA_ALLOW_ANONYMOUS`                                | `true` opens `/api/facts` without Keycloak (demo/development only; otherwise it answers 503) |
| `UI_DIR`                                                | built UI to serve (default `anketa-ui/dist`)                                                  |
| `SENTRY_DSN`                                            | optional error reporting                                                                      |
| `TLS_KEY_FILE`, `TLS_CERT_FILE`                         | serve HTTPS directly (usually TLS ends at the ingress)                                        |

Endpoints: `GET/PUT/DELETE /api/facts/:path`, `GET /api/keycloak.json`, `GET /healthz`,
`GET /metrics` (Prometheus). The fact store is in memory for now.

During `npm run dev` the UI proxies `/api` to `ANKETA_BACKEND_URL` (default
`http://localhost:3001`).

UI build options: `VITE_SENTRY_DSN` (optional), `VITE_DEFAULT_CATALOG`, `VITE_PLANTUML_URL`
(PlantUML server for `plantuml` code blocks; unset keeps them as code so no content leaves the
browser).

### Docker

```bash
docker build -t anketa .
docker run -p 3001:3001 -e ANKETA_ALLOW_ANONYMOUS=true anketa
```

## Catalogs

Catalogs are serialized catalog objects. Load one with
`catalogFromYaml(text)` from `anketa-core`; `catalog.save()` gives the same structure back.

Regenerate the BSI catalog from the Kompendium documents:

```bash
cd anketa-bsi
pip install -r requirements.txt
python create_catalog.py      # writes ../catalogs/bsi2023.yml
```

Formulas (`visible: '{index.prozesse.ISMS.anforderungen.ISMS_1.value > 0}'`) are JavaScript-like
expressions. They are parsed with [jsep](https://github.com/EricSmekens/jsep) and interpreted, never
executed as code; they can read answers (`<path>.value`) but cannot reach prototypes or globals.

## Architecture

### Fact

Each question holds a `Fact`: its value plus the time it was set. Values are scalars, dates
or lists. Facts can be computed by a formula (`factEvaluator`); evaluation runs in dependency
order over the whole catalog.

Question types: open text (with validators for e-mail, names, URLs, IPv4/CIDR, private
networks, VLAN, MAC, phone numbers, markdown), numeric, date, options (single choice),
multi-select, Likert scales, suggestions, complex values (links, users, locations) and lists.

### Structure

Catalogs contain sections (volume, chapter, sub-chapter), groups, rows and matrices; every item
has an id (letters, digits, single `-` or `_`, at most 36 characters) and is addressed by its
dotted path.

### Options and translations

Options and all texts are translation keys with messages per language; the UI switches between
German and English and falls back to the default language.

## Roadmap


```plantuml
@startmindmap
+ MVP
++ Hierarchy
+++ By Standard
++++ ISO
++++ BSI
++++ TiSAX
++ Track
+++ Maturity
+++ protection requirement
+++ Responsibilities
++++ Prozess
++++ Data
++++ Assets
+++ Roles
++++ Associater Roles with Responsibilities
++++ Dereive Rights

+ Asset
++ Kind
+++ Hardware
+++ VMs
+++ OS
+++ Protocolls
+++ Applications
++++ Databases
+++ Mobile Devices
+++ Access Methods
+++ Processes
++ Properties
+++ ID
+++ protection requirement
+++ Associations and Relations
+++ Location
+++ Device Specific

+ Document Management
++ Documents itself are manged outside of anketa
++ anketa tracks links
+++ Keep track of versions
+++ Keep track of validity
++++ Trigger if document needs re-evaluation

+ Risk management
++ Risk Properties
+++ ID
+++ Description
+++ Responsible
+++ Affected Roles
+++ Probability (0-5)
+++ Impact (0-5)
+++ Risk Class
+++ Mitigation Method
++++ take measures
+++++ Tickets
+++++ Teams
++++ avoid
++++ accept risk
++++ transfer risk


@endmindmap
```

