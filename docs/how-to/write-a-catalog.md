---
type: Howto
title: "How do I write a catalog?"
description: "A catalog in YAML: sections, groups, rows, matrices and questions, ids and paths, translations, validators and formulas."
tags: [howto, catalog, yaml, questions, formulas]
aliases: [questionnaire, yaml catalog, audit catalog]
status: stable
timestamp: "2026-12-02T09:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-02T09:00:00Z"}
sources:
  - anketa-core/src/catalog_loader.ts
  - anketa-core/src/item_factory.ts
  - anketa-core/src/base/types.ts
  - catalogs/bsi2023.yml
  - anketa-ui/src/catalogs.ts
---

# How do I write a catalog?

Write a YAML file with an `id`, `type: Catalog`, a `title` and `children`: sections that contain
groups, rows, matrices and questions. Load it with `catalogFromYaml`, or add it to
`anketa-ui/src/catalogs.ts` to open it in the UI.

```yaml
id: example
type: Catalog
title:
  - language: en
    message: Example audit
  - language: de
    message: Beispiel-Audit
children:
  - id: scope
    type: Section
    sectionType: Chapter
    title:
      - language: en
        message: Scope
    children:
      - id: cloud
        type: Question
        questionType: Dichotomous
        title:
          - language: en
            message: Do you run services in a public cloud?
  - id: cloud_controls
    type: Section
    sectionType: Chapter
    visible: '{scope.cloud.value == true}'
    title:
      - language: en
        message: Cloud controls
    children:
      - id: owner
        type: Question
        questionType: Open
        validator:
          type: Text
          subType: EMail
        title:
          - language: en
            message: Who is responsible? (e-mail)
```

# What are ids and paths?

Every item has an `id` of letters and digits, joined by single `-` or `_`, at most 36 characters.
An item is addressed by the ids on its path from the catalog, joined by dots:
`scope.cloud`, or in the BSI catalog `index.prozesse.ISMS.anforderungen.ISMS_1`. Paths are the
keys under which answers are stored.

# Which item types are there?

- **Section** with a `sectionType` (Volume, Chapter, Paragraph, …): the structure of the tree.
- **Group**: a box of questions under one title.
- **Row**: questions side by side.
- **Matrix**: the same questions for several rows.
- **Text**: Markdown text without an answer.
- **Question** with a `questionType`: Open, Numeric, Scale, Options, Dichotomous (yes/no),
  Likert, Suggestions, Date, List, Complex (a link, a person, a location), MultiSelectOptions,
  Comment.

`title`, `description`, `help`, `placeholder` and option labels are lists of
`{language, message}`; the UI picks the current language.

# How do I check answers?

Give a question a `validator`: `Text` with a `subType` (Generic, EMail, Name, Word, Uri,
WebUrl, IP, CIDR, VLAN, PRIVATE_IP, PRIVATE_IP_CIDR, PRIVATE_IPV4_NETWORK_CIDR, MacAddress,
PhoneNumber; Generic also takes `pattern`, `minLength`, `maxLength`), `Numeric`, `Scale`, `Options`, `Date`, `Markdown` or `IpComparison` (networks must not overlap). The validator reports
errors, warnings and information, shown under the field.

# How do formulas decide what is shown?

`visible`, `required` and `readonly` take `true`, `false` or a formula in braces. A formula reads
answers by path (`<path>.value`) and uses JavaScript's operators; see [Formulas](../architecture/formulas.md).

# Where to read next

- [Catalog model](../architecture/catalog-model.md): the tree, facts, loading and saving.
- [Rebuild the BSI catalog](rebuild-the-bsi-catalog.md): the large real example.

# Citations

1. `anketa-core/src/catalog_loader.ts`: `catalogFromYaml`, `catalogFromObject`.
2. `anketa-core/src/item_factory.ts`: `itemFromAny`, `questionFromAny`, the `questionType` names.
3. `anketa-core/src/base/types.ts`: `QuestionType`, `ValidatorType`, `TextValidatorType`.
4. `catalogs/bsi2023.yml`: sections, assessment groups, `visible` formulas.
