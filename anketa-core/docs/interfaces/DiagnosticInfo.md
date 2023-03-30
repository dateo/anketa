[anketa-core](../README.md) / [Exports](../modules.md) / DiagnosticInfo

# Interface: DiagnosticInfo

## Implemented by

- [`Diagnostic`](../classes/Diagnostic.md)
- [`ValidationError`](../classes/ValidationError.md)
- [`ValidationInfo`](../classes/ValidationInfo.md)
- [`ValidationWarning`](../classes/ValidationWarning.md)

## Table of contents

### Properties

- [detail](DiagnosticInfo.md#detail)
- [severity](DiagnosticInfo.md#severity)
- [source](DiagnosticInfo.md#source)
- [summary](DiagnosticInfo.md#summary)

## Properties

### detail

• `Optional` `Readonly` **detail**: [`TextMessage`](../modules.md#textmessage)

#### Defined in

src/validation/diagnostic.ts:19

___

### severity

• `Readonly` **severity**: [`Severity`](../enums/Severity.md)

#### Defined in

src/validation/diagnostic.ts:12

___

### source

• `Optional` `Readonly` **source**: `any`

#### Defined in

src/validation/diagnostic.ts:21

___

### summary

• `Readonly` **summary**: [`TextMessage`](../modules.md#textmessage)

#### Defined in

src/validation/diagnostic.ts:16
