[anketa-core](../README.md) / [Exports](../modules.md) / Diagnostic

# Class: Diagnostic

## Implements

- [`DiagnosticInfo`](../interfaces/DiagnosticInfo.md)

## Table of contents

### Constructors

- [constructor](Diagnostic.md#constructor)

### Properties

- [detail](Diagnostic.md#detail)
- [severity](Diagnostic.md#severity)
- [source](Diagnostic.md#source)
- [summary](Diagnostic.md#summary)

## Constructors

### constructor

• **new Diagnostic**(`severity`, `summary`, `detail?`, `source?`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `severity` | [`Severity`](../enums/Severity.md) |
| `summary` | [`TextMessage`](../modules.md#textmessage) |
| `detail?` | [`TextMessage`](../modules.md#textmessage) |
| `source?` | `any` |

#### Defined in

src/validation/diagnostic.ts:39

## Properties

### detail

• `Optional` `Readonly` **detail**: [`TextMessage`](../modules.md#textmessage)

#### Implementation of

[DiagnosticInfo](../interfaces/DiagnosticInfo.md).[detail](../interfaces/DiagnosticInfo.md#detail)

#### Defined in

src/validation/diagnostic.ts:34

___

### severity

• `Readonly` **severity**: [`Severity`](../enums/Severity.md)

#### Implementation of

[DiagnosticInfo](../interfaces/DiagnosticInfo.md).[severity](../interfaces/DiagnosticInfo.md#severity)

#### Defined in

src/validation/diagnostic.ts:27

___

### source

• `Optional` `Readonly` **source**: `any`

#### Implementation of

[DiagnosticInfo](../interfaces/DiagnosticInfo.md).[source](../interfaces/DiagnosticInfo.md#source)

#### Defined in

src/validation/diagnostic.ts:37

___

### summary

• `Readonly` **summary**: [`TextMessage`](../modules.md#textmessage)

#### Implementation of

[DiagnosticInfo](../interfaces/DiagnosticInfo.md).[summary](../interfaces/DiagnosticInfo.md#summary)

#### Defined in

src/validation/diagnostic.ts:31
