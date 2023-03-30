[anketa-core](../README.md) / [Exports](../modules.md) / NumericValidator

# Class: NumericValidator

## Hierarchy

- [`Validator`](Validator.md)

  ↳ **`NumericValidator`**

  ↳↳ [`ScaleValidator`](ScaleValidator.md)

## Table of contents

### Constructors

- [constructor](NumericValidator.md#constructor)

### Properties

- [\_decimals](NumericValidator.md#_decimals)
- [\_type](NumericValidator.md#_type)
- [max](NumericValidator.md#max)
- [min](NumericValidator.md#min)
- [numeric\_errors\_nan](NumericValidator.md#numeric_errors_nan)
- [numeric\_errors\_to\_high](NumericValidator.md#numeric_errors_to_high)
- [numeric\_errors\_to\_low](NumericValidator.md#numeric_errors_to_low)

### Accessors

- [decimals](NumericValidator.md#decimals)
- [type](NumericValidator.md#type)

### Methods

- [read](NumericValidator.md#read)
- [save](NumericValidator.md#save)
- [validate](NumericValidator.md#validate)

## Constructors

### constructor

• **new NumericValidator**(`type?`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `type?` | [`ValidatorType`](../enums/ValidatorType.md) |

#### Overrides

[Validator](Validator.md).[constructor](Validator.md#constructor)

#### Defined in

src/validation/numeric_validator.ts:15

## Properties

### \_decimals

• `Protected` **\_decimals**: `number` = `0`

#### Defined in

src/validation/numeric_validator.ts:13

___

### \_type

• **\_type**: [`ValidatorType`](../enums/ValidatorType.md)

#### Inherited from

[Validator](Validator.md).[_type](Validator.md#_type)

#### Defined in

src/validation/validator.ts:13

___

### max

• **max**: `number` = `Number.MAX_SAFE_INTEGER`

#### Defined in

src/validation/numeric_validator.ts:11

___

### min

• **min**: `number` = `Number.MIN_SAFE_INTEGER`

#### Defined in

src/validation/numeric_validator.ts:10

___

### numeric\_errors\_nan

▪ `Static` `Readonly` **numeric\_errors\_nan**: ``"default/validators/numeric/errors/nan"``

#### Defined in

src/validation/numeric_validator.ts:21

___

### numeric\_errors\_to\_high

▪ `Static` `Readonly` **numeric\_errors\_to\_high**: ``"default/validators/numeric/errors/to_long"``

#### Defined in

src/validation/numeric_validator.ts:20

___

### numeric\_errors\_to\_low

▪ `Static` `Readonly` **numeric\_errors\_to\_low**: ``"default/validators/numeric/errors/to_short"``

#### Defined in

src/validation/numeric_validator.ts:19

## Accessors

### decimals

• `get` **decimals**(): `number`

#### Returns

`number`

#### Defined in

src/validation/numeric_validator.ts:77

• `set` **decimals**(`val`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `val` | `number` |

#### Returns

`void`

#### Defined in

src/validation/numeric_validator.ts:81

___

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

▸ **read**(`o`): [`NumericValidator`](NumericValidator.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`NumericValidator`](NumericValidator.md)

#### Overrides

[Validator](Validator.md).[read](Validator.md#read)

#### Defined in

src/validation/numeric_validator.ts:49

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Overrides

[Validator](Validator.md).[save](Validator.md#save)

#### Defined in

src/validation/numeric_validator.ts:63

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

src/validation/numeric_validator.ts:28
