[anketa-core](../README.md) / [Exports](../modules.md) / TextValidator

# Class: TextValidator

## Hierarchy

- [`Validator`](Validator.md)

  ↳ **`TextValidator`**

## Table of contents

### Constructors

- [constructor](TextValidator.md#constructor)

### Properties

- [\_pattern](TextValidator.md#_pattern)
- [\_subType](TextValidator.md#_subtype)
- [\_type](TextValidator.md#_type)
- [maxLength](TextValidator.md#maxlength)
- [minLength](TextValidator.md#minlength)
- [multiLine](TextValidator.md#multiline)
- [text\_errors\_multiline](TextValidator.md#text_errors_multiline)
- [text\_errors\_pattern](TextValidator.md#text_errors_pattern)
- [text\_errors\_to\_long](TextValidator.md#text_errors_to_long)
- [text\_errors\_to\_short](TextValidator.md#text_errors_to_short)

### Accessors

- [pattern](TextValidator.md#pattern)
- [subType](TextValidator.md#subtype)
- [type](TextValidator.md#type)

### Methods

- [read](TextValidator.md#read)
- [save](TextValidator.md#save)
- [validate](TextValidator.md#validate)

## Constructors

### constructor

• **new TextValidator**(`subType?`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `subType?` | [`TextValidatorType`](../enums/TextValidatorType.md) |

#### Overrides

[Validator](Validator.md).[constructor](Validator.md#constructor)

#### Defined in

src/validation/text_validator.ts:41

## Properties

### \_pattern

• `Private` **\_pattern**: `undefined` \| `RegExp`

#### Defined in

src/validation/text_validator.ts:25

___

### \_subType

• `Private` **\_subType**: [`TextValidatorType`](../enums/TextValidatorType.md) = `TextValidatorType.Generic`

#### Defined in

src/validation/text_validator.ts:24

___

### \_type

• **\_type**: [`ValidatorType`](../enums/ValidatorType.md)

#### Inherited from

[Validator](Validator.md).[_type](Validator.md#_type)

#### Defined in

src/validation/validator.ts:13

___

### maxLength

• **maxLength**: `number` = `DEFAULT_MAX_TEXT_LENGTH`

#### Defined in

src/validation/text_validator.ts:27

___

### minLength

• **minLength**: `number` = `0`

#### Defined in

src/validation/text_validator.ts:26

___

### multiLine

• **multiLine**: `boolean` = `false`

#### Defined in

src/validation/text_validator.ts:28

___

### text\_errors\_multiline

▪ `Static` `Readonly` **text\_errors\_multiline**: ``"default/validators/text/errors/multiline"``

#### Defined in

src/validation/text_validator.ts:33

___

### text\_errors\_pattern

▪ `Static` `Readonly` **text\_errors\_pattern**: ``"default/validators/text/errors/pattern"``

#### Defined in

src/validation/text_validator.ts:32

___

### text\_errors\_to\_long

▪ `Static` `Readonly` **text\_errors\_to\_long**: ``"default/validators/text/errors/to_long"``

#### Defined in

src/validation/text_validator.ts:31

___

### text\_errors\_to\_short

▪ `Static` `Readonly` **text\_errors\_to\_short**: ``"default/validators/text/errors/to_short"``

#### Defined in

src/validation/text_validator.ts:30

## Accessors

### pattern

• `get` **pattern**(): `undefined` \| `RegExp`

#### Returns

`undefined` \| `RegExp`

#### Defined in

src/validation/text_validator.ts:164

• `set` **pattern**(`val`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `val` | `undefined` \| `string` \| `RegExp` |

#### Returns

`void`

#### Defined in

src/validation/text_validator.ts:168

___

### subType

• `get` **subType**(): [`TextValidatorType`](../enums/TextValidatorType.md)

#### Returns

[`TextValidatorType`](../enums/TextValidatorType.md)

#### Defined in

src/validation/text_validator.ts:119

• `set` **subType**(`subType`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `subType` | [`TextValidatorType`](../enums/TextValidatorType.md) |

#### Returns

`void`

#### Defined in

src/validation/text_validator.ts:123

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

▸ **read**(`o`): [`TextValidator`](TextValidator.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`TextValidator`](TextValidator.md)

#### Overrides

[Validator](Validator.md).[read](Validator.md#read)

#### Defined in

src/validation/text_validator.ts:70

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Overrides

[Validator](Validator.md).[save](Validator.md#save)

#### Defined in

src/validation/text_validator.ts:98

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

src/validation/text_validator.ts:48
