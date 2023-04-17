[anketa-core](../README.md) / [Exports](../modules.md) / OptionsQuestion

# Class: OptionsQuestion

## Hierarchy

- [`Question`](Question.md)<`number`\>

  ↳ **`OptionsQuestion`**

  ↳↳ [`SuggestionsQuestion`](SuggestionsQuestion.md)

  ↳↳ [`LikertQuestion`](LikertQuestion.md)

## Table of contents

### Constructors

- [constructor](OptionsQuestion.md#constructor)

### Properties

- [\_id](OptionsQuestion.md#_id)
- [\_options](OptionsQuestion.md#_options)
- [\_type](OptionsQuestion.md#_type)
- [\_validator](OptionsQuestion.md#_validator)
- [attributes](OptionsQuestion.md#attributes)
- [children](OptionsQuestion.md#children)
- [description](OptionsQuestion.md#description)
- [evaluationId](OptionsQuestion.md#evaluationid)
- [factEvaluator](OptionsQuestion.md#factevaluator)
- [help](OptionsQuestion.md#help)
- [isHierarchyObject](OptionsQuestion.md#ishierarchyobject)
- [parent](OptionsQuestion.md#parent)
- [placeholder](OptionsQuestion.md#placeholder)
- [questionType](OptionsQuestion.md#questiontype)
- [readonly](OptionsQuestion.md#readonly)
- [readonlyEvaluator](OptionsQuestion.md#readonlyevaluator)
- [required](OptionsQuestion.md#required)
- [requiredEvaluator](OptionsQuestion.md#requiredevaluator)
- [visible](OptionsQuestion.md#visible)
- [visibleEvaluator](OptionsQuestion.md#visibleevaluator)
- [DEFAULT\_VALIDATOR](OptionsQuestion.md#default_validator)

### Accessors

- [fact](OptionsQuestion.md#fact)
- [id](OptionsQuestion.md#id)
- [optionsValidator](OptionsQuestion.md#optionsvalidator)
- [path](OptionsQuestion.md#path)
- [title](OptionsQuestion.md#title)
- [type](OptionsQuestion.md#type)
- [validator](OptionsQuestion.md#validator)

### Methods

- [addChild](OptionsQuestion.md#addchild)
- [containsChild](OptionsQuestion.md#containschild)
- [getOptions](OptionsQuestion.md#getoptions)
- [getValidator](OptionsQuestion.md#getvalidator)
- [inPath](OptionsQuestion.md#inpath)
- [item](OptionsQuestion.md#item)
- [read](OptionsQuestion.md#read)
- [removeChild](OptionsQuestion.md#removechild)
- [save](OptionsQuestion.md#save)
- [setFactValue](OptionsQuestion.md#setfactvalue)
- [setSuggestOnly](OptionsQuestion.md#setsuggestonly)
- [validate](OptionsQuestion.md#validate)

## Constructors

### constructor

• **new OptionsQuestion**(`id`, `title`, `options`, `type?`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |
| `title` | [`TextMessage`](../modules.md#textmessage) |
| `options` | [`Options`](../modules.md#options) |
| `type?` | [`QuestionType`](../enums/QuestionType.md) |

#### Overrides

[Question](Question.md).[constructor](Question.md#constructor)

#### Defined in

src/options_question.ts:11

## Properties

### \_id

• **\_id**: `string`

#### Inherited from

[Question](Question.md).[_id](Question.md#_id)

#### Defined in

src/base/identifiable.ts:14

___

### \_options

• `Private` **\_options**: [`Options`](../modules.md#options)

#### Defined in

src/options_question.ts:9

___

### \_type

• **\_type**: [`ItemType`](../enums/ItemType.md)

#### Inherited from

[Question](Question.md).[_type](Question.md#_type)

#### Defined in

src/item.ts:9

___

### \_validator

• `Optional` **\_validator**: [`Validator`](Validator.md)

#### Inherited from

[Question](Question.md).[_validator](Question.md#_validator)

#### Defined in

src/question.ts:34

___

### attributes

• `Readonly` **attributes**: `Map`<`string`, `any`\>

#### Inherited from

[Question](Question.md).[attributes](Question.md#attributes)

#### Defined in

src/item.ts:11

___

### children

• **children**: [`HierarchyObjectCollection`](HierarchyObjectCollection.md)<[`Item`](Item.md)\>

#### Inherited from

[Question](Question.md).[children](Question.md#children)

#### Defined in

src/base/hierachical.ts:18

___

### description

• `Optional` **description**: [`TextMessage`](../modules.md#textmessage)

longer description additonally to the title

#### Inherited from

[Question](Question.md).[description](Question.md#description)

#### Defined in

src/question.ts:17

___

### evaluationId

• **evaluationId**: `number` = `0`

#### Inherited from

[Question](Question.md).[evaluationId](Question.md#evaluationid)

#### Defined in

src/question.ts:32

___

### factEvaluator

• `Optional` **factEvaluator**: [`Evaluator`](Evaluator.md)<`number`\>

#### Inherited from

[Question](Question.md).[factEvaluator](Question.md#factevaluator)

#### Defined in

src/question.ts:36

___

### help

• `Optional` **help**: [`TextMessage`](../modules.md#textmessage)

optional help message

#### Inherited from

[Question](Question.md).[help](Question.md#help)

#### Defined in

src/question.ts:19

___

### isHierarchyObject

• `Readonly` **isHierarchyObject**: `boolean` = `true`

#### Inherited from

[Question](Question.md).[isHierarchyObject](Question.md#ishierarchyobject)

#### Defined in

src/base/hierachical.ts:19

___

### parent

• **parent**: `undefined` \| [`Item`](Item.md)

#### Inherited from

[Question](Question.md).[parent](Question.md#parent)

#### Defined in

src/base/hierachical.ts:17

___

### placeholder

• `Optional` **placeholder**: [`TextMessage`](../modules.md#textmessage)

optional placeholder message

#### Inherited from

[Question](Question.md).[placeholder](Question.md#placeholder)

#### Defined in

src/question.ts:21

___

### questionType

• **questionType**: [`QuestionType`](../enums/QuestionType.md)

#### Inherited from

[Question](Question.md).[questionType](Question.md#questiontype)

#### Defined in

src/question.ts:15

___

### readonly

• **readonly**: `boolean` = `false`

#### Inherited from

[Question](Question.md).[readonly](Question.md#readonly)

#### Defined in

src/question.ts:30

___

### readonlyEvaluator

• `Optional` **readonlyEvaluator**: [`Evaluator`](Evaluator.md)<`boolean`\>

#### Inherited from

[Question](Question.md).[readonlyEvaluator](Question.md#readonlyevaluator)

#### Defined in

src/question.ts:29

___

### required

• **required**: `boolean` = `true`

#### Inherited from

[Question](Question.md).[required](Question.md#required)

#### Defined in

src/question.ts:27

___

### requiredEvaluator

• `Optional` **requiredEvaluator**: [`Evaluator`](Evaluator.md)<`boolean`\>

#### Inherited from

[Question](Question.md).[requiredEvaluator](Question.md#requiredevaluator)

#### Defined in

src/question.ts:26

___

### visible

• **visible**: `boolean` = `true`

#### Inherited from

[Question](Question.md).[visible](Question.md#visible)

#### Defined in

src/question.ts:24

___

### visibleEvaluator

• `Optional` **visibleEvaluator**: [`Evaluator`](Evaluator.md)<`boolean`\>

#### Inherited from

[Question](Question.md).[visibleEvaluator](Question.md#visibleevaluator)

#### Defined in

src/question.ts:23

___

### DEFAULT\_VALIDATOR

▪ `Static` `Readonly` **DEFAULT\_VALIDATOR**: [`TextValidator`](TextValidator.md)

#### Inherited from

[Question](Question.md).[DEFAULT_VALIDATOR](Question.md#default_validator)

#### Defined in

src/question.ts:14

## Accessors

### fact

• `get` **fact**(): [`Fact`](Fact.md)<`T`\>

#### Returns

[`Fact`](Fact.md)<`T`\>

#### Inherited from

Question.fact

#### Defined in

src/question.ts:195

• `set` **fact**(`fact`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `fact` | [`Fact`](Fact.md)<`T`\> |

#### Returns

`void`

#### Inherited from

Question.fact

#### Defined in

src/question.ts:199

___

### id

• `get` **id**(): `string`

#### Returns

`string`

#### Inherited from

Question.id

#### Defined in

src/base/identifiable.ts:35

• `set` **id**(`id`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |

#### Returns

`void`

#### Inherited from

Question.id

#### Defined in

src/base/identifiable.ts:39

___

### optionsValidator

• `get` **optionsValidator**(): [`OptionsValidator`](OptionsValidator.md)

#### Returns

[`OptionsValidator`](OptionsValidator.md)

#### Defined in

src/options_question.ts:39

___

### path

• `get` **path**(): `string`

#### Returns

`string`

#### Inherited from

Question.path

#### Defined in

src/base/hierachical.ts:103

___

### title

• `get` **title**(): [`TextMessage`](../modules.md#textmessage)

#### Returns

[`TextMessage`](../modules.md#textmessage)

#### Inherited from

Question.title

#### Defined in

src/item.ts:37

• `set` **title**(`title`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `title` | [`TextMessage`](../modules.md#textmessage) |

#### Returns

`void`

#### Inherited from

Question.title

#### Defined in

src/item.ts:48

___

### type

• `get` **type**(): [`ItemType`](../enums/ItemType.md)

#### Returns

[`ItemType`](../enums/ItemType.md)

#### Inherited from

Question.type

#### Defined in

src/item.ts:92

___

### validator

• `get` **validator**(): [`Validator`](Validator.md)

#### Returns

[`Validator`](Validator.md)

#### Inherited from

Question.validator

#### Defined in

src/question.ts:175

• `set` **validator**(`validator`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `validator` | [`Validator`](Validator.md) |

#### Returns

`void`

#### Inherited from

Question.validator

#### Defined in

src/question.ts:179

## Methods

### addChild

▸ **addChild**(`item`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `item` | [`Item`](Item.md) |

#### Returns

`void`

#### Inherited from

[Question](Question.md).[addChild](Question.md#addchild)

#### Defined in

src/base/hierachical.ts:52

___

### containsChild

▸ **containsChild**(`child`): `boolean`

#### Parameters

| Name | Type |
| :------ | :------ |
| `child` | `string` \| [`Item`](Item.md) |

#### Returns

`boolean`

#### Inherited from

[Question](Question.md).[containsChild](Question.md#containschild)

#### Defined in

src/base/hierachical.ts:60

___

### getOptions

▸ **getOptions**(`ctx`): `Map`<`string`, [`TextMessage`](../modules.md#textmessage)\>

#### Parameters

| Name | Type |
| :------ | :------ |
| `ctx` | [`ExecutionContext`](ExecutionContext.md) |

#### Returns

`Map`<`string`, [`TextMessage`](../modules.md#textmessage)\>

#### Defined in

src/options_question.ts:46

___

### getValidator

▸ **getValidator**<`T`\>(): `undefined` \| `T`

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends [`Validator`](Validator.md)<`T`\> |

#### Returns

`undefined` \| `T`

#### Inherited from

[Question](Question.md).[getValidator](Question.md#getvalidator)

#### Defined in

src/question.ts:183

___

### inPath

▸ **inPath**(`path`): `boolean`

#### Parameters

| Name | Type |
| :------ | :------ |
| `path` | `string` |

#### Returns

`boolean`

#### Inherited from

[Question](Question.md).[inPath](Question.md#inpath)

#### Defined in

src/base/hierachical.ts:70

___

### item

▸ **item**<`T`\>(`key`): `undefined` \| `T`

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends [`Item`](Item.md)<`T`\> |

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |

#### Returns

`undefined` \| `T`

#### Inherited from

[Question](Question.md).[item](Question.md#item)

#### Defined in

src/item.ts:24

___

### read

▸ **read**(`o`): [`OptionsQuestion`](OptionsQuestion.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`OptionsQuestion`](OptionsQuestion.md)

#### Overrides

[Question](Question.md).[read](Question.md#read)

#### Defined in

src/options_question.ts:17

___

### removeChild

▸ **removeChild**(`child`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `child` | `string` \| [`Item`](Item.md) |

#### Returns

`void`

#### Inherited from

[Question](Question.md).[removeChild](Question.md#removechild)

#### Defined in

src/base/hierachical.ts:74

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Overrides

[Question](Question.md).[save](Question.md#save)

#### Defined in

src/options_question.ts:28

___

### setFactValue

▸ **setFactValue**(`val?`, `i18nContext?`, `timestamp?`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `val?` | `string` \| `number` |
| `i18nContext?` | [`I18nContext`](I18nContext.md) |
| `timestamp?` | `number` |

#### Returns

`void`

#### Inherited from

[Question](Question.md).[setFactValue](Question.md#setfactvalue)

#### Defined in

src/question.ts:203

___

### setSuggestOnly

▸ **setSuggestOnly**(`val`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `val` | `boolean` |

#### Returns

`void`

#### Defined in

src/options_question.ts:53

___

### validate

▸ **validate**(`ctx`): [`ValidationContext`](ValidationContext.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `ctx` | [`ExecutionContext`](ExecutionContext.md) |

#### Returns

[`ValidationContext`](ValidationContext.md)

#### Inherited from

[Question](Question.md).[validate](Question.md#validate)

#### Defined in

src/question.ts:188
