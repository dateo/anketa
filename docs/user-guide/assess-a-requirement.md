---
type: Howto
title: "How do I assess a BSI requirement?"
description: "Open a module, go to its requirements, and give each one a person responsible, a degree of fulfilment and a remark."
tags: [user-guide, bsi, assessment]
aliases: [requirement, Anforderung, degree of fulfilment, Erfüllungsgrad, assessment]
status: stable
timestamp: "2026-12-06T12:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-06T12:00:00Z"}
sources:
  - catalogs/bsi2023.yml
  - anketa-ui/src/components/question_card/index.tsx
  - anketa-ui/src/components/section_card/index.tsx
---

# How do I assess a BSI requirement?

Click a module in the contents tree, then its chapter **Anforderungen**. Under each requirement
there is an **Assessment** box: enter who is responsible, choose the degree of fulfilment, and
add a remark if you want.

# What does a module show?

The BSI text in its own order: Beschreibung (description), Gefährdungslage (threats),
Anforderungen (requirements) and Weiterführende Informationen (further information). The tree
shows the same chapters below the module, so you can jump to any of them.

![Module ORP.1 Organisation open: its chapters in the tree on the left, the description on the page.](../images/screenshots/anketa-module.png)

# How do I fill in the assessment?

![Requirement ORP.1.A1 with Jana Beispiel as the person responsible, the degree of fulfilment on Verbesserungspotential and a remark shown as a formatted list.](../images/screenshots/anketa-requirement.png)

- **Verantwortlicher**: the person responsible for the requirement.
- **Erfüllungsgrad**: one of six steps. **<offen>** (open, not assessed yet; the start value),
  **N/A**, **Hauptabweichung** (major deviation), **Nebenabweichung** (minor deviation),
  **Verbesserungspotential** (room for improvement) and **voll erfüllt** (fully met). Click the
  step; the chosen one turns blue.
- **Bemerkung** (optional): a remark in Markdown. Click **Editor** to write, and the same button
  again to see it formatted. Lists, bold, links and tables work.

Requirements are grouped as in the Kompendium: Basis-Anforderungen, Standard-Anforderungen and
the requirements for increased protection needs. All three groups show whatever level the module
has in the index. Requirements the BSI has withdrawn (entfallen) are not shown.

# Citations

1. `catalogs/bsi2023.yml`: the `assessment` group of each requirement with `responsible`, `compliance` and `comment`.
2. `anketa-ui/src/components/question_card/index.tsx`: the scale as a row of choices (`getTable`) and the Markdown editor.
3. `anketa-ui/src/components/section_card/index.tsx`: the headings of modules, chapters and requirements.
