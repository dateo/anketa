# Security policy

## Reporting a vulnerability

Please report security problems **privately** through GitHub's security
advisories, not in a public issue, pull request or discussion:

**<https://github.com/dateo/anketa/security/advisories/new>**
(the repository's _Security_ tab → _Report a vulnerability_)

Only the maintainers see the report. Please include:

- the version or commit: `@dateo/anketa-core` from npm, or the commit of the
  web UI, backend or Docker image you run;
- how it runs: `npm run dev`, the backend (`anketa-backend`), the Docker
  image, with or without Keycloak, with `ANKETA_ALLOW_ANONYMOUS`;
- what an attacker can do, and what they need for it (a crafted catalog, a
  signed-in user, network access to the backend);
- the steps or a proof of concept, and anything you know about a fix.

## Security contacts

| Who                                                    | Role       | Contact                          |
| ------------------------------------------------------ | ---------- | -------------------------------- |
| Carsten Zeumer ([czeumer](https://github.com/czeumer)) | maintainer | GitHub security advisory (above) |
| Noah Zeumer ([noahzmr](https://github.com/noahzmr))    | maintainer | GitHub security advisory (above) |

## What happens next

The maintainers aim to acknowledge a report within 7 days, agree on a
disclosure date with you, fix the problem and publish the advisory with the
fix (GitHub can assign a CVE). You are credited in the advisory unless you
prefer not to be.

## Supported versions

| Version                                                  | Security fixes                   |
| -------------------------------------------------------- | -------------------------------- |
| the latest `@dateo/anketa-core` release and `main`       | yes                              |
| older releases                                           | no: update to the latest release |

## Scope

The answers to an audit catalog describe an organisation's weak points, so
these matter most (see [docs/architecture/security.md](docs/architecture/security.md)):

- reading or changing answers through the facts API without a valid Keycloak
  token, while `ANKETA_ALLOW_ANONYMOUS` is not set;
- a catalog or an answer that runs code: formulas, Markdown, the Mermaid and
  PlantUML plugins;
- data sent to a third party that no setting names (Sentry, PlantUML);
- the Docker image and the published npm package.
