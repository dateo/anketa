---
type: Howto
title: "How do I choose which BSI modules apply?"
description: "Set N/A, Basis, Standard or Erhöht per module in the index; modules set to N/A leave the catalog."
tags: [user-guide, bsi, index]
aliases: [index, modules, N/A, Basis, Standard, Erhöht]
status: stable
timestamp: "2026-12-06T12:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-06T12:00:00Z"}
sources:
  - catalogs/bsi2023.yml
  - anketa-ui/src/components/matrix_card/index.tsx
---

# How do I choose which BSI modules apply?

Open the BSI catalog; it starts on its **Index**. For each of the 111 modules choose a level:
**N/A** (does not apply), **Basis**, **Standard** or **Erhöht**. Every module starts on Basis.
A module set to N/A disappears from the contents tree and from the catalog.

![The index with ISMS.1 and ORP.1 on Standard, ORP.2 on N/A and ORP.4 on Erhöht; ORP.2 is no longer in the contents tree on the left.](../images/screenshots/anketa-index-levels.png)

# How is the index arranged?

Like the Kompendium: first the process modules (Prozesse: ISMS, ORP, CON, OPS, DER), then the
system modules (Systeme: APP, SYS, IND, NET, INF). Each layer is one table with a row per module
and a column per level. Click the circle in the column you want.

# What changes when I choose a level?

The catalog evaluates its formulas again right away. A module on N/A is hidden with all its
requirements. Basis, Standard and Erhöht keep it, and today they all show the same: every
requirement of the module, Basis, Standard and increased protection needs alike. The level is
saved with your other answers ([Where are my answers kept?](where-are-my-answers.md)), so a
later catalog version can use it to narrow the requirements down.

# Can I get a module back?

Yes. Set it to Basis, Standard or Erhöht again in the index, and it is back in the tree and on
the page.

# Citations

1. `catalogs/bsi2023.yml`: the `index` section with one Likert row per module and the `visible` formulas of the modules.
2. `anketa-ui/src/components/matrix_card/index.tsx`: the table of levels.
