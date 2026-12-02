---
type: Concept
title: "Formulas"
description: "How a formula in braces is parsed with jsep, what it may read, how it is evaluated in dependency order, and why it never runs as JavaScript."
tags: [architecture, formulas, runtime, jsep]
aliases: [expressions, visible, evaluator]
status: stable
timestamp: "2026-12-02T09:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-02T09:00:00Z"}
sources:
  - anketa-core/src/runtime/parser.ts
  - anketa-core/src/runtime/execution_context.ts
  - anketa-core/src/base/evaluator.ts
---

# Formulas

A formula is a property value in braces, such as
`visible: '{index.prozesse.ISMS.anforderungen.ISMS_1.value > 0}'`. anketa parses it with
[jsep](https://github.com/EricSmekens/jsep) into a syntax tree and evaluates that tree itself.
It never hands the text to JavaScript.

# What may a formula read?

- `<path>.value`: the current answer of a question, `<path>.old` its previous value.
- `<path>.<property>`: the evaluated value of another formula property, such as `visible`.
- `now`: the current date.

Operators are JavaScript's: comparison, arithmetic, `&&`, `||`, `!`, the conditional `? :`,
arrays and member access. Identifiers resolve only to the values handed in, never to inherited
members; member names like `constructor`, `prototype` or `__proto__` are refused. A formula
that fails evaluates to `undefined`.

# In which order are formulas evaluated?

The `ExecutionContext` collects every evaluator of the catalog with the paths it depends on. It
evaluates those whose dependencies are resolved, then the next round, until nothing is left; a
cycle is evaluated once more with what is known. It runs again when an answer changes.

# Citations

1. `anketa-core/src/runtime/parser.ts`: the jsep plugin, `evaluate`, `forbiddenMember`.
2. `anketa-core/src/runtime/execution_context.ts`: collecting and ordering evaluators.
3. `anketa-core/src/base/evaluator.ts`: `Evaluator`, `FactEvaluator`, `PropertyEvaluator`.
