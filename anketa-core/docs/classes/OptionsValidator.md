[anketa-core](../README.md) / [Exports](../modules.md) / OptionsValidator

# Class: OptionsValidator

## Hierarchy

- [`Validator`](Validator.md)

  ↳ **`OptionsValidator`**

## Table of contents

### Constructors

- [constructor](OptionsValidator.md#constructor)

### Properties

- [\_options](OptionsValidator.md#_options)
- [\_type](OptionsValidator.md#_type)
- [multiple\_choice](OptionsValidator.md#multiple_choice)
- [suggestOnly](OptionsValidator.md#suggestonly)
- [errors\_not\_an\_option](OptionsValidator.md#errors_not_an_option)
- [options\_choose](OptionsValidator.md#options_choose)
- [options\_true\_false](OptionsValidator.md#options_true_false)
- [options\_yes\_no](OptionsValidator.md#options_yes_no)

### Accessors

- [options](OptionsValidator.md#options)
- [type](OptionsValidator.md#type)

### Methods

- [read](OptionsValidator.md#read)
- [save](OptionsValidator.md#save)
- [validate](OptionsValidator.md#validate)

## Constructors

### constructor

• **new OptionsValidator**(`options`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `options` | [`Options`](../modules.md#options) |

#### Overrides

[Validator](Validator.md).[constructor](Validator.md#constructor)

#### Defined in

src/validation/options_validator.ts:34

## Properties

### \_options

• `Private` **\_options**: [`Options`](../modules.md#options)

#### Defined in

src/validation/options_validator.ts:12

___

### \_type

• **\_type**: [`ValidatorType`](../enums/ValidatorType.md)

#### Inherited from

[Validator](Validator.md).[_type](Validator.md#_type)

#### Defined in

src/validation/validator.ts:13

___

### multiple\_choice

• `Private` **multiple\_choice**: `boolean`

#### Defined in

src/validation/options_validator.ts:13

___

### suggestOnly

• **suggestOnly**: `boolean` = `false`

#### Defined in

src/validation/options_validator.ts:14

___

### errors\_not\_an\_option

▪ `Static` `Readonly` **errors\_not\_an\_option**: `string`

#### Defined in

src/validation/options_validator.ts:16

___

### options\_choose

▪ `Static` `Readonly` **options\_choose**: `string`

#### Defined in

src/validation/options_validator.ts:18

___

### options\_true\_false

▪ `Static` `Readonly` **options\_true\_false**: `string`

#### Defined in

src/validation/options_validator.ts:20

___

### options\_yes\_no

▪ `Static` `Readonly` **options\_yes\_no**: `string`

#### Defined in

src/validation/options_validator.ts:19

## Accessors

### options

• `get` **options**(): [`Options`](../modules.md#options)

#### Returns

[`Options`](../modules.md#options)

#### Defined in

src/validation/options_validator.ts:78

• `set` **options**(`options`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `options` | [`Options`](../modules.md#options) |

#### Returns

`void`

#### Defined in

src/validation/options_validator.ts:82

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

▸ **read**(`o`): [`OptionsValidator`](OptionsValidator.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`OptionsValidator`](OptionsValidator.md)

#### Overrides

[Validator](Validator.md).[read](Validator.md#read)

#### Defined in

src/validation/options_validator.ts:50

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Overrides

[Validator](Validator.md).[save](Validator.md#save)

#### Defined in

src/validation/options_validator.ts:65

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

src/validation/options_validator.ts:40
