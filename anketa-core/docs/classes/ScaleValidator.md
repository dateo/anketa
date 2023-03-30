[anketa-core](../README.md) / [Exports](../modules.md) / ScaleValidator

# Class: ScaleValidator

## Hierarchy

- [`NumericValidator`](NumericValidator.md)

  ↳ **`ScaleValidator`**

## Table of contents

### Constructors

- [constructor](ScaleValidator.md#constructor)

### Properties

- [\_decimals](ScaleValidator.md#_decimals)
- [\_type](ScaleValidator.md#_type)
- [max](ScaleValidator.md#max)
- [min](ScaleValidator.md#min)
- [step](ScaleValidator.md#step)
- [numeric\_errors\_nan](ScaleValidator.md#numeric_errors_nan)
- [numeric\_errors\_to\_high](ScaleValidator.md#numeric_errors_to_high)
- [numeric\_errors\_to\_low](ScaleValidator.md#numeric_errors_to_low)
- [range\_errors\_out\_of\_scale](ScaleValidator.md#range_errors_out_of_scale)
- [warning\_float\_input](ScaleValidator.md#warning_float_input)

### Accessors

- [decimals](ScaleValidator.md#decimals)
- [type](ScaleValidator.md#type)

### Methods

- [read](ScaleValidator.md#read)
- [save](ScaleValidator.md#save)
- [validate](ScaleValidator.md#validate)

## Constructors

### constructor

• **new ScaleValidator**(`min?`, `max?`, `decimals?`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `min?` | `number` |
| `max?` | `number` |
| `decimals?` | `number` |

#### Overrides

[NumericValidator](NumericValidator.md).[constructor](NumericValidator.md#constructor)

#### Defined in

src/validation/scale_validator.ts:14

## Properties

### \_decimals

• `Protected` **\_decimals**: `number` = `0`

#### Inherited from

[NumericValidator](NumericValidator.md).[_decimals](NumericValidator.md#_decimals)

#### Defined in

src/validation/numeric_validator.ts:13

___

### \_type

• **\_type**: [`ValidatorType`](../enums/ValidatorType.md)

#### Inherited from

[NumericValidator](NumericValidator.md).[_type](NumericValidator.md#_type)

#### Defined in

src/validation/validator.ts:13

___

### max

• **max**: `number` = `Number.MAX_SAFE_INTEGER`

#### Inherited from

[NumericValidator](NumericValidator.md).[max](NumericValidator.md#max)

#### Defined in

src/validation/numeric_validator.ts:11

___

### min

• **min**: `number` = `Number.MIN_SAFE_INTEGER`

#### Inherited from

[NumericValidator](NumericValidator.md).[min](NumericValidator.md#min)

#### Defined in

src/validation/numeric_validator.ts:10

___

### step

• **step**: `number` = `1`

#### Defined in

src/validation/scale_validator.ts:12

___

### numeric\_errors\_nan

▪ `Static` `Readonly` **numeric\_errors\_nan**: ``"default/validators/numeric/errors/nan"``

#### Inherited from

[NumericValidator](NumericValidator.md).[numeric_errors_nan](NumericValidator.md#numeric_errors_nan)

#### Defined in

src/validation/numeric_validator.ts:21

___

### numeric\_errors\_to\_high

▪ `Static` `Readonly` **numeric\_errors\_to\_high**: ``"default/validators/numeric/errors/to_long"``

#### Inherited from

[NumericValidator](NumericValidator.md).[numeric_errors_to_high](NumericValidator.md#numeric_errors_to_high)

#### Defined in

src/validation/numeric_validator.ts:20

___

### numeric\_errors\_to\_low

▪ `Static` `Readonly` **numeric\_errors\_to\_low**: ``"default/validators/numeric/errors/to_short"``

#### Inherited from

[NumericValidator](NumericValidator.md).[numeric_errors_to_low](NumericValidator.md#numeric_errors_to_low)

#### Defined in

src/validation/numeric_validator.ts:19

___

### range\_errors\_out\_of\_scale

▪ `Static` `Readonly` **range\_errors\_out\_of\_scale**: ``"default.validators.scale.errors.out_of_scale"``

#### Defined in

src/validation/scale_validator.ts:27

___

### warning\_float\_input

▪ `Static` `Readonly` **warning\_float\_input**: ``"default.validators.scale.warnings.float_input"``

#### Defined in

src/validation/scale_validator.ts:32

## Accessors

### decimals

• `get` **decimals**(): `number`

#### Returns

`number`

#### Overrides

NumericValidator.decimals

#### Defined in

src/validation/scale_validator.ts:73

• `set` **decimals**(`val`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `val` | `number` |

#### Returns

`void`

#### Overrides

NumericValidator.decimals

#### Defined in

src/validation/scale_validator.ts:77

___

### type

• `get` **type**(): [`ValidatorType`](../enums/ValidatorType.md)

#### Returns

[`ValidatorType`](../enums/ValidatorType.md)

#### Inherited from

NumericValidator.type

#### Defined in

src/validation/validator.ts:41

## Methods

### read

▸ **read**(`o`): [`ScaleValidator`](ScaleValidator.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`ScaleValidator`](ScaleValidator.md)

#### Overrides

[NumericValidator](NumericValidator.md).[read](NumericValidator.md#read)

#### Defined in

src/validation/scale_validator.ts:55

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Overrides

[NumericValidator](NumericValidator.md).[save](NumericValidator.md#save)

#### Defined in

src/validation/scale_validator.ts:65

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

[NumericValidator](NumericValidator.md).[validate](NumericValidator.md#validate)

#### Defined in

src/validation/scale_validator.ts:37
