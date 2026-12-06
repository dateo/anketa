---
type: Concept
title: "What is on the screen?"
description: "The sidebar with the catalogs and the contents tree, the top bar with the language switch, and the page with the open part of the catalog."
tags: [user-guide, ui, navigation]
aliases: [layout, sidebar, contents tree, top bar]
status: stable
timestamp: "2026-12-06T12:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-06T12:00:00Z"}
sources:
  - anketa-ui/src/App.tsx
  - anketa-ui/src/components/catalog_tree/index.tsx
  - anketa-ui/src/theme/app.css
---

# What is on the screen?

Three parts: the dark **sidebar** on the left lists the catalogs and the contents of the open
one, the **top bar** names the open catalog and switches the language, and the **page** shows the
part of the catalog you chose in the sidebar.

![The BSI catalog in demo mode: the sidebar with the catalogs and the contents tree, the top bar, and the index of the catalog on the page.](../images/screenshots/anketa-index.png)

# What is in the sidebar?

- **Catalogs**: the catalogs this installation offers, by default the BSI IT-Grundschutz 2023
  and the small test catalog. A click opens one; Ctrl+click opens it in a new tab.
- **Contents**: the catalog's chapters as a tree. A click on a chapter shows it on the page; the
  arrow in front of it only opens or closes its branch. The chapter you are in is marked with a
  blue bar. Groups of questions, such as "Personal data" in the test catalog, are entries too: a
  click scrolls to them.

The tree follows your answers. In the BSI catalog, a module you set to N/A in the index leaves
the tree ([Choose BSI modules](choose-bsi-modules.md)).

With the keyboard, Tab reaches the tree; the arrow keys move up and down, → opens a branch and ←
closes it or goes to the parent, Enter opens the chapter.

# What is in the top bar?

- The **open catalog**, with its icon.
- The **language switch**: Deutsch and English. It changes the texts of the catalog and of
  anketa itself. The BSI catalog is German only, so its texts stay German.
- Your **initials** when you are signed in, a **D** for demo mode.

# What is on the page?

A banner in demo mode, the breadcrumb (Catalogs › the catalog), the catalog's title, then one
card with the chapter you chose: its headings, the text of the catalog and the questions.

# Where to read next

- [Choose which BSI modules apply](choose-bsi-modules.md)
- [Answer questions](answer-questions.md)
- [anketa on a phone](on-a-phone.md)

# Citations

1. `anketa-ui/src/App.tsx`: the shell with sidebar (`nav`), top bar (`top`) and page, `DemoNotice`, the language switch.
2. `anketa-ui/src/components/catalog_tree/index.tsx`: the contents tree, its keys and what a click does.
3. `anketa-ui/src/theme/app.css`: the layout and the breakpoints at 1024 and 640 pixels.
