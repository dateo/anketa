---
type: Concept
title: "Catalog model"
description: "The tree of a catalog: item types, ids and paths, question types, validators, translations, facts and how a catalog is loaded and saved."
tags: [architecture, catalog, model, core]
aliases: [item tree, question types, facts]
status: stable
timestamp: "2026-12-02T09:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-02T09:00:00Z"}
sources:
  - anketa-core/src/base/types.ts
  - anketa-core/src/base/fact.ts
  - anketa-core/src/base/hierarchy.ts
  - anketa-core/src/catalog_loader.ts
  - anketa-core/src/item_factory.ts
  - anketa-core/src/validation/validator_factory.ts
  - anketa-core/src/storage/types.ts
---

# Catalog model

A catalog is a tree of items. The catalog is the root; sections give it structure; groups, rows
and matrices arrange questions; questions hold the answers as facts. Every item has an id, a
type, a title per language and optional attributes, and is reached by its path.

# How is the tree built?

```mermaid
flowchart TD
  cat["Catalog"] --> sec["Section<br/>Volume, Chapter, SubChapter, Paragraph"]
  sec --> sec2["Section"]
  sec --> grp["Group"]
  grp --> row["Row / Matrix"]
  grp --> q["Question"]
  row --> q2["Question"]
  sec --> txt["Text"]
  q --> fact[("Fact")]
```

Children are kept in an ordered map per parent (`HierarchyObjectCollection`); a change anywhere
notifies the parents, which is how the UI and formulas learn about new answers.

# What is an id and what is a path?

An id is letters and digits joined by single `-` or `_`, at most 36 characters (`validId`). A
path joins the ids from below the catalog with `.` (`PATH_SEPARATOR`), at most 1,024 characters
on the API (`validPath`). Answers are stored under the path.

# Which question types are there?

`QuestionType`: Open, Numeric, Scale, Options, Dichotomous, Likert, Rating, Rank, Suggestions,
Date, Time, DateTime, List, Complex, MultiSelectOptions, Comment. The UI has an editor for Open,
Numeric, Options and Dichotomous, Likert, Suggestions, Date, List, Complex (Link, User, Location),
MultiSelectOptions and Comment. A `questionType` of the form `<catalog>.<name>` refers to a
question type defined in another catalog.

# How are answers checked?

A question may carry a validator (`ValidatorType`: Text, Numeric, Scale, Options, Date, Markdown,
IpComparison). Validation produces diagnostics with a severity (error, warning, information)
that the UI shows under the field.

# What is a fact?

The value of one question with its timestamp: a string, number, boolean, date or a list of them
(`Fact`, `NumberFact`, `IntegerFact`, `DateFact`). Facts are what the backend stores; `Storage`
is the interface for a store (`get`, `set`, `keys`, `delete`, `clear`, `subscribe`), with
`InMemoryStore` the only implementation today.

# How is a catalog loaded and saved?

`catalogFromYaml(text)` parses YAML and calls `catalogFromObject`, which builds each item through
`itemFromAny` and `questionFromAny`. `catalog.save()` returns the same structure, so a loaded
catalog can be written back unchanged.

# Citations

1. `anketa-core/src/base/types.ts`: `QuestionType`, `ValidatorType`, `SectionType`, `ItemType`.
2. `anketa-core/src/base/fact.ts`, `typed_facts.ts`: facts.
3. `anketa-core/src/base/hierarchy.ts`: the ordered children and change notification.
4. `anketa-core/src/catalog_loader.ts`, `item_factory.ts`: loading.
5. `anketa-core/src/storage/types.ts`: `Storage`.
