---
type: Howto
title: "How do I answer questions?"
description: "Text, choices, scales, dates and structured values; what \"(optional)\" means, how checks report a wrong value, and why questions appear and disappear."
tags: [user-guide, questions, validation, formulas]
aliases: [question types, optional, required, validation, checks, Likert, formula]
status: stable
timestamp: "2026-12-06T12:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-06T12:00:00Z"}
sources:
  - anketa-ui/src/components/question_card/index.tsx
  - anketa-ui/src/components/question_card/complex_question_editor.tsx
  - anketa-ui/src/components/matrix_card/index.tsx
  - anketa-ui/src/test_catalog.ts
  - anketa-core/src/base/types.ts
---

# How do I answer questions?

Type or choose the answer; anketa saves it as you go. Questions are required unless the label
says **(optional)**. When you leave a field whose value does not fit its check, the field turns
red and says why. The pictures on this page are the test catalog in English, which has every
question type.

# Which kinds of questions are there?

| What you see | What you give |
| --- | --- |
| A text field | Free text, often with a check (below); long answers get a text area. |
| A Markdown editor | Formatted text: write in **Editor**, see the result with the same button. |
| A number field | A number; some have a lower and upper limit. |
| Round buttons in a list | One of a few choices, such as Female, Male, Diverse. |
| A drop-down | One of many choices, such as the country of birth. |
| A field with suggestions | Type to filter a list and pick an entry, such as a job title. |
| A row of choices | One step of a scale, such as the degree of fulfilment. |
| A table of statements | A Likert scale: how much you agree with each statement. |
| A date field | A date, typed in your language's format or picked from the calendar. |
| A box with an edit button | A structured value such as a link or a person, entered in a dialog. |

# What does "(optional)" mean?

You may leave the question empty. Questions without the mark are required; anketa marks required
questions this way round so that the common case needs no symbol.

# How do checks work?

A text question can check its value as an e-mail address, a name, a URI or web URL, an IPv4
address, a private IPv4 address, a CIDR range, a VLAN number, a MAC address or a phone number.
The check runs when you leave the field. A wrong value turns the field red and shows the reason
below it; correct it and the message goes away.

![The personal data of the test catalog with an e-mail address without @, marked red with "Value does not match required pattern".](../images/screenshots/anketa-checks.png)

# How do I answer a Likert scale?

Each statement is a row, each answer a column: click the circle under your answer. On a phone the
answers are listed under each statement instead ([On a phone](on-a-phone.md)).

![A five-step agreement scale with both statements answered, a URI that passes its check and a web URL that does not.](../images/screenshots/anketa-likert.png)

# Why do questions appear and disappear?

The catalog decides with small formulas, based on your answers. In the test catalog, choosing
**Diverse** shows the fields Identity and Pronoun, and entering a birthday shows a read-only
**Age** field with the age worked out. In the BSI catalog the index decides which modules are
shown.

![Gender set to Diverse with the fields Identity and Pronoun beside it, Germany as country of birth, a birthday of 05/14/1990 and the computed age 36.](../images/screenshots/anketa-formula.png)

# Citations

1. `anketa-ui/src/components/question_card/index.tsx`: the editor per question type, the "(optional)" mark, errors after leaving a field.
2. `anketa-ui/src/components/question_card/complex_question_editor.tsx`: structured values and their dialog.
3. `anketa-ui/src/components/matrix_card/index.tsx`: the Likert table.
4. `anketa-ui/src/test_catalog.ts`: Diverse, Identity, Pronoun and the computed age.
5. `anketa-core/src/base/types.ts`: `TextValidatorType`, the kinds of text checks.
