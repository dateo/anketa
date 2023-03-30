[anketa-core](../README.md) / [Exports](../modules.md) / ValidationError

# Class: ValidationError

## Hierarchy

- `Error`

  ↳ **`ValidationError`**

## Implements

- [`DiagnosticInfo`](../interfaces/DiagnosticInfo.md)

## Table of contents

### Constructors

- [constructor](ValidationError.md#constructor)

### Properties

- [cause](ValidationError.md#cause)
- [detail](ValidationError.md#detail)
- [message](ValidationError.md#message)
- [name](ValidationError.md#name)
- [severity](ValidationError.md#severity)
- [source](ValidationError.md#source)
- [stack](ValidationError.md#stack)
- [summary](ValidationError.md#summary)
- [prepareStackTrace](ValidationError.md#preparestacktrace)
- [stackTraceLimit](ValidationError.md#stacktracelimit)

### Methods

- [captureStackTrace](ValidationError.md#capturestacktrace)

## Constructors

### constructor

• **new ValidationError**(`summary`, `detail?`, `source?`, `options?`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `summary` | [`TextMessage`](../modules.md#textmessage) |
| `detail?` | [`TextMessage`](../modules.md#textmessage) |
| `source?` | `any` |
| `options?` | `any` |

#### Overrides

Error.constructor

#### Defined in

src/validation/errors.ts:10

## Properties

### cause

• `Optional` **cause**: `unknown`

#### Inherited from

Error.cause

#### Defined in

node_modules/typescript/lib/lib.es2022.error.d.ts:26

___

### detail

• `Optional` **detail**: [`TextMessage`](../modules.md#textmessage)

#### Implementation of

[DiagnosticInfo](../interfaces/DiagnosticInfo.md).[detail](../interfaces/DiagnosticInfo.md#detail)

#### Defined in

src/validation/errors.ts:6

___

### message

• **message**: `string`

#### Inherited from

Error.message

#### Defined in

node_modules/typescript/lib/lib.es5.d.ts:1054

___

### name

• **name**: `string`

#### Inherited from

Error.name

#### Defined in

node_modules/typescript/lib/lib.es5.d.ts:1053

___

### severity

• `Readonly` **severity**: [`Severity`](../enums/Severity.md) = `Severity.Error`

#### Implementation of

[DiagnosticInfo](../interfaces/DiagnosticInfo.md).[severity](../interfaces/DiagnosticInfo.md#severity)

#### Defined in

src/validation/errors.ts:7

___

### source

• `Optional` `Readonly` **source**: `any`

#### Implementation of

[DiagnosticInfo](../interfaces/DiagnosticInfo.md).[source](../interfaces/DiagnosticInfo.md#source)

#### Defined in

src/validation/errors.ts:8

___

### stack

• `Optional` **stack**: `string`

#### Inherited from

Error.stack

#### Defined in

node_modules/typescript/lib/lib.es5.d.ts:1055

___

### summary

• **summary**: [`TextMessage`](../modules.md#textmessage)

#### Implementation of

[DiagnosticInfo](../interfaces/DiagnosticInfo.md).[summary](../interfaces/DiagnosticInfo.md#summary)

#### Defined in

src/validation/errors.ts:5

___

### prepareStackTrace

▪ `Static` `Optional` **prepareStackTrace**: (`err`: `Error`, `stackTraces`: `CallSite`[]) => `any`

#### Type declaration

▸ (`err`, `stackTraces`): `any`

Optional override for formatting stack traces

**`See`**

https://v8.dev/docs/stack-trace-api#customizing-stack-traces

##### Parameters

| Name | Type |
| :------ | :------ |
| `err` | `Error` |
| `stackTraces` | `CallSite`[] |

##### Returns

`any`

#### Inherited from

Error.prepareStackTrace

#### Defined in

node_modules/@types/node/globals.d.ts:11

___

### stackTraceLimit

▪ `Static` **stackTraceLimit**: `number`

#### Inherited from

Error.stackTraceLimit

#### Defined in

node_modules/@types/node/globals.d.ts:13

## Methods

### captureStackTrace

▸ `Static` **captureStackTrace**(`targetObject`, `constructorOpt?`): `void`

Create .stack property on a target object

#### Parameters

| Name | Type |
| :------ | :------ |
| `targetObject` | `object` |
| `constructorOpt?` | `Function` |

#### Returns

`void`

#### Inherited from

Error.captureStackTrace

#### Defined in

node_modules/@types/node/globals.d.ts:4
