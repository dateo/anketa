[anketa-core](../README.md) / [Exports](../modules.md) / DateValidator

# Class: DateValidator

## Hierarchy

- [`Validator`](Validator.md)

  ↳ **`DateValidator`**

## Table of contents

### Constructors

- [constructor](DateValidator.md#constructor)

### Properties

- [\_type](DateValidator.md#_type)
- [max](DateValidator.md#max)
- [min](DateValidator.md#min)
- [numeric\_errors\_nan](DateValidator.md#numeric_errors_nan)
- [numeric\_errors\_to\_high](DateValidator.md#numeric_errors_to_high)
- [numeric\_errors\_to\_low](DateValidator.md#numeric_errors_to_low)

### Accessors

- [type](DateValidator.md#type)

### Methods

- [read](DateValidator.md#read)
- [save](DateValidator.md#save)
- [validate](DateValidator.md#validate)

## Constructors

### constructor

• **new DateValidator**(`type?`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `type?` | [`ValidatorType`](../enums/ValidatorType.md) |

#### Overrides

[Validator](Validator.md).[constructor](Validator.md#constructor)

#### Defined in

src/validation/date_validator.ts:15

## Properties

### \_type

• **\_type**: [`ValidatorType`](../enums/ValidatorType.md)

#### Inherited from

[Validator](Validator.md).[_type](Validator.md#_type)

#### Defined in

src/validation/validator.ts:13

___

### max

• `Optional` **max**: `Date`

#### Defined in

src/validation/date_validator.ts:13

___

### min

• `Optional` **min**: `Date`

#### Defined in

src/validation/date_validator.ts:12

___

### numeric\_errors\_nan

▪ `Static` `Readonly` **numeric\_errors\_nan**: ``"default/validators/numeric/errors/nan"``

#### Defined in

src/validation/date_validator.ts:21

___

### numeric\_errors\_to\_high

▪ `Static` `Readonly` **numeric\_errors\_to\_high**: ``"default/validators/numeric/errors/to_long"``

#### Defined in

src/validation/date_validator.ts:20

___

### numeric\_errors\_to\_low

▪ `Static` `Readonly` **numeric\_errors\_to\_low**: ``"default/validators/numeric/errors/to_short"``

#### Defined in

src/validation/date_validator.ts:19

## Accessors

### type

• `get` **type**(): [`ValidatorType`](../enums/ValidatorType.md)

#### Returns

[`ValidatorType`](../enums/ValidatorType.md)

#### Inherited from

Validator.type

#### Defined in

src/validation/validator.ts:41

## Methods

### read

▸ **read**(`o`): [`DateValidator`](DateValidator.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`DateValidator`](DateValidator.md)

#### Overrides

[Validator](Validator.md).[read](Validator.md#read)

#### Defined in

src/validation/date_validator.ts:44

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Overrides

[Validator](Validator.md).[save](Validator.md#save)

#### Defined in

src/validation/date_validator.ts:55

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

#### Overrides

[Validator](Validator.md).[validate](Validator.md#validate)

#### Defined in

src/validation/date_validator.ts:28
