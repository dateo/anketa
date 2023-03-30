[anketa-core](../README.md) / [Exports](../modules.md) / Validator

# Class: Validator

## Hierarchy

- **`Validator`**

  ↳ [`MarkdownValidator`](MarkdownValidator.md)

  ↳ [`TextValidator`](TextValidator.md)

  ↳ [`OptionsValidator`](OptionsValidator.md)

  ↳ [`NumericValidator`](NumericValidator.md)

  ↳ [`DateValidator`](DateValidator.md)

## Implements

- [`Serializable`](../interfaces/Serializable.md)

## Table of contents

### Constructors

- [constructor](Validator.md#constructor)

### Properties

- [\_type](Validator.md#_type)

### Accessors

- [type](Validator.md#type)

### Methods

- [read](Validator.md#read)
- [save](Validator.md#save)
- [validate](Validator.md#validate)

## Constructors

### constructor

• **new Validator**(`type`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `type` | [`ValidatorType`](../enums/ValidatorType.md) |

#### Defined in

src/validation/validator.ts:15

## Properties

### \_type

• **\_type**: [`ValidatorType`](../enums/ValidatorType.md)

#### Defined in

src/validation/validator.ts:13

## Accessors

### type

• `get` **type**(): [`ValidatorType`](../enums/ValidatorType.md)

#### Returns

[`ValidatorType`](../enums/ValidatorType.md)

#### Defined in

src/validation/validator.ts:41

## Methods

### read

▸ **read**(`o`): [`Validator`](Validator.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`Validator`](Validator.md)

#### Implementation of

Serializable.read

#### Defined in

src/validation/validator.ts:19

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Implementation of

Serializable.save

#### Defined in

src/validation/validator.ts:31

___

### validate

▸ **validate**(`ctx`, `fact`): [`ValidationContext`](ValidationContext.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `ctx` | [`ExecutionContext`](ExecutionContext.md) |
| `fact` | [`Fact`](Fact.md)<[`EvaluatorValue`](../modules.md#evaluatorvalue)\> |

#### Returns

[`ValidationContext`](ValidationContext.md)

#### Defined in

src/validation/validator.ts:37
