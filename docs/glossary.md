---
type: Reference
title: "Glossary"
description: "The terms used across anketa's documentation and interface, from catalog and item path to fact and formula."
tags: [glossary, reference]
status: stable
timestamp: "2026-12-06T12:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-02T09:00:00Z"}
---

# Glossary

| Term | Meaning |
|---|---|
| **Anketa** | анкета, "questionnaire" in Russian, Ukrainian, Bulgarian and Serbian; from the French *enquête*. The product is written lowercase: anketa. |
| **Assessment** | In the BSI catalog, the group under each requirement: degree of fulfilment, responsible person, comment. |
| **BSI catalog** | `catalogs/bsi2023.yml`, built from the BSI IT-Grundschutz-Kompendium 2023: 111 modules, 5,616 requirements. |
| **Catalog** | A questionnaire as data: the root of a tree of sections, groups, rows, matrices and questions, written in YAML. |
| **Demo mode** | The UI without a backend or without Keycloak: no sign-in, answers in the browser only. |
| **Contents tree** | The tree in the web UI's sidebar: the open catalog's sections and groups. A click on a section shows it on the page. |
| **Degree of fulfilment** | *Erfüllungsgrad*, in the BSI assessment: <offen>, N/A, Hauptabweichung, Nebenabweichung, Verbesserungspotential, voll erfüllt. |
| **Diagnostic** | A validation result with a severity: error, warning or information. |
| **Fact** | The answer to one question with its timestamp; stored under the question's path. |
| **Formula** | A property value in braces, such as `{a.b.value > 0}`, evaluated by anketa without running JavaScript. |
| **Group** | A box of questions under one title. |
| **Id** | An item's name within its parent: letters and digits joined by single `-` or `_`, at most 36 characters. |
| **Index** | In the BSI catalog, the section where you choose which modules apply; their `visible` formulas read it. |
| **Item** | Any node of a catalog: section, group, row, matrix, text or question. |
| **Matrix** | The same questions asked for several rows. |
| **Optional** | A question that may stay empty; the UI marks it "(optional)". Questions without the mark are required. |
| **Path** | The ids from below the catalog to an item, joined by dots: `index.prozesse.ISMS`. |
| **Question type** | What kind of answer a question takes: Open, Numeric, Options, Dichotomous, Likert, Suggestions, Date, List, Complex, MultiSelectOptions, Comment and more. |
| **Row** | Questions shown side by side. |
| **Section** | A structural level of a catalog: Volume, Chapter, SubChapter or Paragraph. |
| **Validator** | A rule a question's answer must keep: Text (with a `subType` such as EMail or CIDR), Numeric, Scale, Options, Date, Markdown, IpComparison. |
