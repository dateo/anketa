[anketa-core](../README.md) / [Exports](../modules.md) / SuggestionsQuestion

# Class: SuggestionsQuestion

## Hierarchy

- [`OptionsQuestion`](OptionsQuestion.md)

  ↳ **`SuggestionsQuestion`**

## Table of contents

### Constructors

- [constructor](SuggestionsQuestion.md#constructor)

### Properties

- [\_id](SuggestionsQuestion.md#_id)
- [\_type](SuggestionsQuestion.md#_type)
- [\_validator](SuggestionsQuestion.md#_validator)
- [attributes](SuggestionsQuestion.md#attributes)
- [children](SuggestionsQuestion.md#children)
- [description](SuggestionsQuestion.md#description)
- [evaluationId](SuggestionsQuestion.md#evaluationid)
- [factEvaluator](SuggestionsQuestion.md#factevaluator)
- [help](SuggestionsQuestion.md#help)
- [isHierarchyObject](SuggestionsQuestion.md#ishierarchyobject)
- [parent](SuggestionsQuestion.md#parent)
- [placeholder](SuggestionsQuestion.md#placeholder)
- [questionType](SuggestionsQuestion.md#questiontype)
- [readonly](SuggestionsQuestion.md#readonly)
- [readonlyEvaluator](SuggestionsQuestion.md#readonlyevaluator)
- [required](SuggestionsQuestion.md#required)
- [requiredEvaluator](SuggestionsQuestion.md#requiredevaluator)
- [visible](SuggestionsQuestion.md#visible)
- [visibleEvaluator](SuggestionsQuestion.md#visibleevaluator)
- [DEFAULT\_VALIDATOR](SuggestionsQuestion.md#default_validator)

### Accessors

- [fact](SuggestionsQuestion.md#fact)
- [id](SuggestionsQuestion.md#id)
- [optionsValidator](SuggestionsQuestion.md#optionsvalidator)
- [path](SuggestionsQuestion.md#path)
- [title](SuggestionsQuestion.md#title)
- [type](SuggestionsQuestion.md#type)
- [validator](SuggestionsQuestion.md#validator)

### Methods

- [addChild](SuggestionsQuestion.md#addchild)
- [containsChild](SuggestionsQuestion.md#containschild)
- [getOptions](SuggestionsQuestion.md#getoptions)
- [getValidator](SuggestionsQuestion.md#getvalidator)
- [inPath](SuggestionsQuestion.md#inpath)
- [item](SuggestionsQuestion.md#item)
- [read](SuggestionsQuestion.md#read)
- [removeChild](SuggestionsQuestion.md#removechild)
- [save](SuggestionsQuestion.md#save)
- [setFactValue](SuggestionsQuestion.md#setfactvalue)
- [setSuggestOnly](SuggestionsQuestion.md#setsuggestonly)
- [validate](SuggestionsQuestion.md#validate)

## Constructors

### constructor

• **new SuggestionsQuestion**(`id`, `title`, `options`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |
| `title` | [`TextMessage`](../modules.md#textmessage) |
| `options` | [`Options`](../modules.md#options) |

#### Overrides

[OptionsQuestion](OptionsQuestion.md).[constructor](OptionsQuestion.md#constructor)

#### Defined in

src/suggestions_question.ts:6

## Properties

### \_id

• **\_id**: `string`

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[_id](OptionsQuestion.md#_id)

#### Defined in

src/base/identifiable.ts:14

___

### \_type

• **\_type**: [`ItemType`](../enums/ItemType.md)

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[_type](OptionsQuestion.md#_type)

#### Defined in

src/item.ts:9

___

### \_validator

• `Optional` **\_validator**: [`Validator`](Validator.md)

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[_validator](OptionsQuestion.md#_validator)

#### Defined in

src/question.ts:34

___

### attributes

• `Readonly` **attributes**: `Map`<`string`, `any`\>

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[attributes](OptionsQuestion.md#attributes)

#### Defined in

src/item.ts:11

___

### children

• **children**: [`HierarchyObjectCollection`](HierarchyObjectCollection.md)<[`Item`](Item.md)\>

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[children](OptionsQuestion.md#children)

#### Defined in

src/base/hierachical.ts:18

___

### description

• `Optional` **description**: [`TextMessage`](../modules.md#textmessage)

longer description additonally to the title

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[description](OptionsQuestion.md#description)

#### Defined in

src/question.ts:17

___

### evaluationId

• **evaluationId**: `number` = `0`

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[evaluationId](OptionsQuestion.md#evaluationid)

#### Defined in

src/question.ts:32

___

### factEvaluator

• `Optional` **factEvaluator**: [`Evaluator`](Evaluator.md)<`number`\>

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[factEvaluator](OptionsQuestion.md#factevaluator)

#### Defined in

src/question.ts:36

___

### help

• `Optional` **help**: [`TextMessage`](../modules.md#textmessage)

optional help message

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[help](OptionsQuestion.md#help)

#### Defined in

src/question.ts:19

___

### isHierarchyObject

• `Readonly` **isHierarchyObject**: `boolean` = `true`

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[isHierarchyObject](OptionsQuestion.md#ishierarchyobject)

#### Defined in

src/base/hierachical.ts:19

___

### parent

• **parent**: `undefined` \| [`Item`](Item.md)

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[parent](OptionsQuestion.md#parent)

#### Defined in

src/base/hierachical.ts:17

___

### placeholder

• `Optional` **placeholder**: [`TextMessage`](../modules.md#textmessage)

optional placeholder message

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[placeholder](OptionsQuestion.md#placeholder)

#### Defined in

src/question.ts:21

___

### questionType

• **questionType**: [`QuestionType`](../enums/QuestionType.md)

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[questionType](OptionsQuestion.md#questiontype)

#### Defined in

src/question.ts:15

___

### readonly

• **readonly**: `boolean` = `false`

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[readonly](OptionsQuestion.md#readonly)

#### Defined in

src/question.ts:30

___

### readonlyEvaluator

• `Optional` **readonlyEvaluator**: [`Evaluator`](Evaluator.md)<`boolean`\>

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[readonlyEvaluator](OptionsQuestion.md#readonlyevaluator)

#### Defined in

src/question.ts:29

___

### required

• **required**: `boolean` = `true`

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[required](OptionsQuestion.md#required)

#### Defined in

src/question.ts:27

___

### requiredEvaluator

• `Optional` **requiredEvaluator**: [`Evaluator`](Evaluator.md)<`boolean`\>

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[requiredEvaluator](OptionsQuestion.md#requiredevaluator)

#### Defined in

src/question.ts:26

___

### visible

• **visible**: `boolean` = `true`

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[visible](OptionsQuestion.md#visible)

#### Defined in

src/question.ts:24

___

### visibleEvaluator

• `Optional` **visibleEvaluator**: [`Evaluator`](Evaluator.md)<`boolean`\>

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[visibleEvaluator](OptionsQuestion.md#visibleevaluator)

#### Defined in

src/question.ts:23

___

### DEFAULT\_VALIDATOR

▪ `Static` `Readonly` **DEFAULT\_VALIDATOR**: [`TextValidator`](TextValidator.md)

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[DEFAULT_VALIDATOR](OptionsQuestion.md#default_validator)

#### Defined in

src/question.ts:14

## Accessors

### fact

• `get` **fact**(): [`Fact`](Fact.md)<`T`\>

#### Returns

[`Fact`](Fact.md)<`T`\>

#### Inherited from

OptionsQuestion.fact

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

OptionsQuestion.fact

#### Defined in

src/question.ts:199

___

### id

• `get` **id**(): `string`

#### Returns

`string`

#### Inherited from

OptionsQuestion.id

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

OptionsQuestion.id

#### Defined in

src/base/identifiable.ts:39

___

### optionsValidator

• `get` **optionsValidator**(): [`OptionsValidator`](OptionsValidator.md)

#### Returns

[`OptionsValidator`](OptionsValidator.md)

#### Inherited from

OptionsQuestion.optionsValidator

#### Defined in

src/options_question.ts:39

___

### path

• `get` **path**(): `string`

#### Returns

`string`

#### Inherited from

OptionsQuestion.path

#### Defined in

src/base/hierachical.ts:103

___

### title

• `get` **title**(): [`TextMessage`](../modules.md#textmessage)

#### Returns

[`TextMessage`](../modules.md#textmessage)

#### Inherited from

OptionsQuestion.title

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

OptionsQuestion.title

#### Defined in

src/item.ts:48

___

### type

• `get` **type**(): [`ItemType`](../enums/ItemType.md)

#### Returns

[`ItemType`](../enums/ItemType.md)

#### Inherited from

OptionsQuestion.type

#### Defined in

src/item.ts:92

___

### validator

• `get` **validator**(): [`Validator`](Validator.md)

#### Returns

[`Validator`](Validator.md)

#### Inherited from

OptionsQuestion.validator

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

OptionsQuestion.validator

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

[OptionsQuestion](OptionsQuestion.md).[addChild](OptionsQuestion.md#addchild)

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

[OptionsQuestion](OptionsQuestion.md).[containsChild](OptionsQuestion.md#containschild)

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

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[getOptions](OptionsQuestion.md#getoptions)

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

[OptionsQuestion](OptionsQuestion.md).[getValidator](OptionsQuestion.md#getvalidator)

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

[OptionsQuestion](OptionsQuestion.md).[inPath](OptionsQuestion.md#inpath)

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

[OptionsQuestion](OptionsQuestion.md).[item](OptionsQuestion.md#item)

#### Defined in

src/item.ts:24

___

### read

▸ **read**(`o`): [`SuggestionsQuestion`](SuggestionsQuestion.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`SuggestionsQuestion`](SuggestionsQuestion.md)

#### Overrides

[OptionsQuestion](OptionsQuestion.md).[read](OptionsQuestion.md#read)

#### Defined in

src/suggestions_question.ts:11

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

[OptionsQuestion](OptionsQuestion.md).[removeChild](OptionsQuestion.md#removechild)

#### Defined in

src/base/hierachical.ts:74

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Overrides

[OptionsQuestion](OptionsQuestion.md).[save](OptionsQuestion.md#save)

#### Defined in

src/suggestions_question.ts:17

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

[OptionsQuestion](OptionsQuestion.md).[setFactValue](OptionsQuestion.md#setfactvalue)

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

#### Inherited from

[OptionsQuestion](OptionsQuestion.md).[setSuggestOnly](OptionsQuestion.md#setsuggestonly)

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

[OptionsQuestion](OptionsQuestion.md).[validate](OptionsQuestion.md#validate)

#### Defined in

src/question.ts:188
