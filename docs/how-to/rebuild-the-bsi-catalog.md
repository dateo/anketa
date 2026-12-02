---
type: Howto
title: "How do I rebuild the BSI catalog?"
description: "Regenerate catalogs/bsi2023.yml from the BSI sources with the Python script in anketa-bsi."
tags: [howto, bsi, catalog, python]
aliases: [it-grundschutz, kompendium, create_catalog]
status: stable
timestamp: "2026-12-02T09:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-02T09:00:00Z"}
sources:
  - anketa-bsi/create_catalog.py
  - anketa-bsi/requirements.txt
  - anketa-bsi/README.md
---

# How do I rebuild the BSI catalog?

Install the script's requirements (`python-docx`, `pyyaml`) and run `create_catalog.py` in `anketa-bsi`; it writes
`catalogs/bsi2023.yml`.

```sh
cd anketa-bsi
pip install -r requirements.txt
python create_catalog.py   # writes ../catalogs/bsi2023.yml
```

# What does the script read?

The Word edition of the IT-Grundschutz-Kompendium 2023: one `.docx` per module in
`anketa-bsi/Edition_2023_Word/`, simplified with the bundled `simplify_docx`. The file names must
be free of umlauts (the folder's README suggests `detox -v ./`). It builds the index (which modules apply), one
section per module with its requirements, and an assessment group per requirement (degree of
fulfilment, responsible person, comment). Requirements the BSI has withdrawn ("ENTFALLEN") stay
in the catalog with `visible: false`.

# How do I check the result?

Run `npm test`: `anketa-core/src/bsi2023_catalog.test.ts` loads the generated catalog and checks
its structure and formulas. CI compiles the script on every push (`python -m py_compile`).

# Citations

1. `anketa-bsi/create_catalog.py`: the generator.
2. `anketa-core/src/bsi2023_catalog.test.ts`: the catalog test.
3. `.github/workflows/ci.yml`, `.gitlab-ci.yml`: the `generators` and `generator` jobs.
