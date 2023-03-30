[anketa-core](../README.md) / [Exports](../modules.md) / MarkdownValidator

# Class: MarkdownValidator

import { Message } from '../'
import { ValidationWarning } from './'
JEST WORKAROUND

import { remark } from 'remark'
import remarkPresetLintConsistent from 'remark-preset-lint-consistent'
import remarkPresetLintRecommended from 'remark-preset-lint-recommended'
import remarkLintListItemIndent from 'remark-lint-list-item-indent'
import { type VFileMessage } from 'vfile-message'

## Hierarchy

- [`Validator`](Validator.md)

  ↳ **`MarkdownValidator`**

## Table of contents

### Constructors

- [constructor](MarkdownValidator.md#constructor)

### Properties

- [\_type](MarkdownValidator.md#_type)
- [maxLength](MarkdownValidator.md#maxlength)
- [minLength](MarkdownValidator.md#minlength)
- [text\_errors\_multiline](MarkdownValidator.md#text_errors_multiline)
- [text\_errors\_pattern](MarkdownValidator.md#text_errors_pattern)
- [text\_errors\_to\_long](MarkdownValidator.md#text_errors_to_long)
- [text\_errors\_to\_short](MarkdownValidator.md#text_errors_to_short)

### Accessors

- [type](MarkdownValidator.md#type)

### Methods

- [read](MarkdownValidator.md#read)
- [save](MarkdownValidator.md#save)
- [validate](MarkdownValidator.md#validate)

## Constructors

### constructor

• **new MarkdownValidator**()

#### Overrides

[Validator](Validator.md).[constructor](Validator.md#constructor)

#### Defined in

src/validation/markdown_validator.ts:36

## Properties

### \_type

• **\_type**: [`ValidatorType`](../enums/ValidatorType.md)

#### Inherited from

[Validator](Validator.md).[_type](Validator.md#_type)

#### Defined in

src/validation/validator.ts:13

___

### maxLength

• **maxLength**: `number` = `512`

#### Defined in

src/validation/markdown_validator.ts:23

___

### minLength

• **minLength**: `number` = `0`

#### Defined in

src/validation/markdown_validator.ts:22

___

### text\_errors\_multiline

▪ `Static` `Readonly` **text\_errors\_multiline**: ``"default/validators/text/errors/multiline"``

#### Defined in

src/validation/markdown_validator.ts:28

___

### text\_errors\_pattern

▪ `Static` `Readonly` **text\_errors\_pattern**: ``"default/validators/text/errors/pattern"``

#### Defined in

src/validation/markdown_validator.ts:27

___

### text\_errors\_to\_long

▪ `Static` `Readonly` **text\_errors\_to\_long**: ``"default/validators/text/errors/to_long"``

#### Defined in

src/validation/markdown_validator.ts:26

___

### text\_errors\_to\_short

▪ `Static` `Readonly` **text\_errors\_to\_short**: ``"default/validators/text/errors/to_short"``

#### Defined in

src/validation/markdown_validator.ts:25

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

▸ **read**(`o`): [`MarkdownValidator`](MarkdownValidator.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`MarkdownValidator`](MarkdownValidator.md)

#### Overrides

[Validator](Validator.md).[read](Validator.md#read)

#### Defined in

src/validation/markdown_validator.ts:71

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Overrides

[Validator](Validator.md).[save](Validator.md#save)

#### Defined in

src/validation/markdown_validator.ts:82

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

src/validation/markdown_validator.ts:40
