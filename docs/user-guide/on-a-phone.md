---
type: Howto
title: "How does anketa work on a phone?"
description: "The menu button, fields in one column, and Likert scales that stack their answers."
tags: [user-guide, mobile, responsive]
aliases: [phone, mobile, tablet, small screen]
status: stable
timestamp: "2026-12-06T12:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-06T12:00:00Z"}
sources:
  - anketa-ui/src/App.tsx
  - anketa-ui/src/theme/app.css
---

# How does anketa work on a phone?

The same as on a desktop, laid out for a narrow screen: the sidebar hides behind the **menu
button** at the top left, the fields stack in one column, and a Likert scale lists its answers
under each statement. Below 1024 pixels wide (tablets, small windows) the sidebar is hidden the
same way; below 640 pixels the rest switches to one column.

# How do I reach the contents?

Tap the menu button (three lines). The sidebar slides in with the catalogs and the contents tree;
tap a chapter to open it, or the cross or the dimmed page to close the sidebar.

![The sidebar open on a phone: the catalogs, then the contents of the BSI catalog.](../images/screenshots/anketa-phone-nav.png)

# How do forms look?

One field below the other, at full width. Formulas work as on a desktop: after **Diverse**, the
fields Identity and Pronoun appear below Gender. The language switch shows **DE** and **EN**.

![The personal data of the test catalog on a phone, with Diverse chosen and the Identity field below it.](../images/screenshots/anketa-phone.png)

# How do I answer a Likert scale on a phone?

Each statement becomes a box with its answers listed below it; tap the answer. Every answer
is large enough to hit with a finger.

![Two statements on a phone, each with its five answers listed below it; Agree and Strongly Agree chosen.](../images/screenshots/anketa-phone-likert.png)

# Citations

1. `anketa-ui/src/App.tsx`: the menu and close buttons, `navOpen`.
2. `anketa-ui/src/theme/app.css`: the breakpoints at 1024 and 640 pixels, the stacked Likert table, touch target sizes for coarse pointers.
