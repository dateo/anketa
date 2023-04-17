[anketa-core](../README.md) / [Exports](../modules.md) / Question

# Class: Question<T\>

## Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends [`EvaluatorValue`](../modules.md#evaluatorvalue) |

## Hierarchy

- [`Item`](Item.md)

  ↳ **`Question`**

  ↳↳ [`OpenQuestion`](OpenQuestion.md)

  ↳↳ [`NumericQuestion`](NumericQuestion.md)

  ↳↳ [`OptionsQuestion`](OptionsQuestion.md)

  ↳↳ [`DateQuestion`](DateQuestion.md)

  ↳↳ [`ListQuestion`](ListQuestion.md)

  ↳↳ [`ComplexQuestion`](ComplexQuestion.md)

## Table of contents

### Constructors

- [constructor](Question.md#constructor)

### Properties

- [\_fact](Question.md#_fact)
- [\_id](Question.md#_id)
- [\_type](Question.md#_type)
- [\_validator](Question.md#_validator)
- [attributes](Question.md#attributes)
- [children](Question.md#children)
- [description](Question.md#description)
- [evaluationId](Question.md#evaluationid)
- [factEvaluator](Question.md#factevaluator)
- [help](Question.md#help)
- [isHierarchyObject](Question.md#ishierarchyobject)
- [parent](Question.md#parent)
- [placeholder](Question.md#placeholder)
- [questionType](Question.md#questiontype)
- [readonly](Question.md#readonly)
- [readonlyEvaluator](Question.md#readonlyevaluator)
- [required](Question.md#required)
- [requiredEvaluator](Question.md#requiredevaluator)
- [visible](Question.md#visible)
- [visibleEvaluator](Question.md#visibleevaluator)
- [DEFAULT\_VALIDATOR](Question.md#default_validator)

### Accessors

- [fact](Question.md#fact)
- [id](Question.md#id)
- [path](Question.md#path)
- [title](Question.md#title)
- [type](Question.md#type)
- [validator](Question.md#validator)

### Methods

- [addChild](Question.md#addchild)
- [containsChild](Question.md#containschild)
- [getValidator](Question.md#getvalidator)
- [inPath](Question.md#inpath)
- [item](Question.md#item)
- [read](Question.md#read)
- [removeChild](Question.md#removechild)
- [save](Question.md#save)
- [setFactValue](Question.md#setfactvalue)
- [validate](Question.md#validate)

## Constructors

### constructor

• **new Question**<`T`\>(`id`, `type`, `title`)

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends [`EvaluatorValue`](../modules.md#evaluatorvalue) |

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |
| `type` | [`QuestionType`](../enums/QuestionType.md) |
| `title` | [`TextMessage`](../modules.md#textmessage) |

#### Overrides

[Item](Item.md).[constructor](Item.md#constructor)

#### Defined in

src/question.ts:39

## Properties

### \_fact

• `Private` **\_fact**: [`Fact`](Fact.md)<`T`\>

#### Defined in

src/question.ts:37

___

### \_id

• **\_id**: `string`

#### Inherited from

[Item](Item.md).[_id](Item.md#_id)

#### Defined in

src/base/identifiable.ts:14

___

### \_type

• **\_type**: [`ItemType`](../enums/ItemType.md)

#### Inherited from

[Item](Item.md).[_type](Item.md#_type)

#### Defined in

src/item.ts:9

___

### \_validator

• `Optional` **\_validator**: [`Validator`](Validator.md)

#### Defined in

src/question.ts:34

___

### attributes

• `Readonly` **attributes**: `Map`<`string`, `any`\>

#### Inherited from

[Item](Item.md).[attributes](Item.md#attributes)

#### Defined in

src/item.ts:11

___

### children

• **children**: [`HierarchyObjectCollection`](HierarchyObjectCollection.md)<[`Item`](Item.md)\>

#### Inherited from

[Item](Item.md).[children](Item.md#children)

#### Defined in

src/base/hierachical.ts:18

___

### description

• `Optional` **description**: [`TextMessage`](../modules.md#textmessage)

longer description additonally to the title

#### Defined in

src/question.ts:17

___

### evaluationId

• **evaluationId**: `number` = `0`

#### Defined in

src/question.ts:32

___

### factEvaluator

• `Optional` **factEvaluator**: [`Evaluator`](Evaluator.md)<`T`\>

#### Defined in

src/question.ts:36

___

### help

• `Optional` **help**: [`TextMessage`](../modules.md#textmessage)

optional help message

#### Defined in

src/question.ts:19

___

### isHierarchyObject

• `Readonly` **isHierarchyObject**: `boolean` = `true`

#### Inherited from

[Item](Item.md).[isHierarchyObject](Item.md#ishierarchyobject)

#### Defined in

src/base/hierachical.ts:19

___

### parent

• **parent**: `undefined` \| [`Item`](Item.md)

#### Inherited from

[Item](Item.md).[parent](Item.md#parent)

#### Defined in

src/base/hierachical.ts:17

___

### placeholder

• `Optional` **placeholder**: [`TextMessage`](../modules.md#textmessage)

optional placeholder message

#### Defined in

src/question.ts:21

___

### questionType

• **questionType**: [`QuestionType`](../enums/QuestionType.md)

#### Defined in

src/question.ts:15

___

### readonly

• **readonly**: `boolean` = `false`

#### Defined in

src/question.ts:30

___

### readonlyEvaluator

• `Optional` **readonlyEvaluator**: [`Evaluator`](Evaluator.md)<`boolean`\>

#### Defined in

src/question.ts:29

___

### required

• **required**: `boolean` = `true`

#### Defined in

src/question.ts:27

___

### requiredEvaluator

• `Optional` **requiredEvaluator**: [`Evaluator`](Evaluator.md)<`boolean`\>

#### Defined in

src/question.ts:26

___

### visible

• **visible**: `boolean` = `true`

#### Defined in

src/question.ts:24

___

### visibleEvaluator

• `Optional` **visibleEvaluator**: [`Evaluator`](Evaluator.md)<`boolean`\>

#### Defined in

src/question.ts:23

___

### DEFAULT\_VALIDATOR

▪ `Static` `Readonly` **DEFAULT\_VALIDATOR**: [`TextValidator`](TextValidator.md)

#### Defined in

src/question.ts:14

## Accessors

### fact

• `get` **fact**(): [`Fact`](Fact.md)<`T`\>

#### Returns

[`Fact`](Fact.md)<`T`\>

#### Defined in

src/question.ts:195

• `set` **fact**(`fact`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `fact` | [`Fact`](Fact.md)<`T`\> |

#### Returns

`void`

#### Defined in

src/question.ts:199

___

### id

• `get` **id**(): `string`

#### Returns

`string`

#### Inherited from

Item.id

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

Item.id

#### Defined in

src/base/identifiable.ts:39

___

### path

• `get` **path**(): `string`

#### Returns

`string`

#### Inherited from

Item.path

#### Defined in

src/base/hierachical.ts:103

___

### title

• `get` **title**(): [`TextMessage`](../modules.md#textmessage)

#### Returns

[`TextMessage`](../modules.md#textmessage)

#### Inherited from

Item.title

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

Item.title

#### Defined in

src/item.ts:48

___

### type

• `get` **type**(): [`ItemType`](../enums/ItemType.md)

#### Returns

[`ItemType`](../enums/ItemType.md)

#### Inherited from

Item.type

#### Defined in

src/item.ts:92

___

### validator

• `get` **validator**(): [`Validator`](Validator.md)

#### Returns

[`Validator`](Validator.md)

#### Defined in

src/question.ts:175

• `set` **validator**(`validator`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `validator` | [`Validator`](Validator.md) |

#### Returns

`void`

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

[Item](Item.md).[addChild](Item.md#addchild)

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

[Item](Item.md).[containsChild](Item.md#containschild)

#### Defined in

src/base/hierachical.ts:60

___

### getValidator

▸ **getValidator**<`T`\>(): `undefined` \| `T`

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends [`Validator`](Validator.md)<`T`\> |

#### Returns

`undefined` \| `T`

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

[Item](Item.md).[inPath](Item.md#inpath)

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

[Item](Item.md).[item](Item.md#item)

#### Defined in

src/item.ts:24

___

### read

▸ **read**(`o`): [`Question`](Question.md)<`T`\>

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`Question`](Question.md)<`T`\>

#### Overrides

[Item](Item.md).[read](Item.md#read)

#### Defined in

src/question.ts:46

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

[Item](Item.md).[removeChild](Item.md#removechild)

#### Defined in

src/base/hierachical.ts:74

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Overrides

[Item](Item.md).[save](Item.md#save)

#### Defined in

src/question.ts:129

___

### setFactValue

▸ **setFactValue**(`val?`, `i18nContext?`, `timestamp?`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `val?` | `string` \| `T` |
| `i18nContext?` | [`I18nContext`](I18nContext.md) |
| `timestamp?` | `number` |

#### Returns

`void`

#### Defined in

src/question.ts:203

___

### validate

▸ **validate**(`ctx`): [`ValidationContext`](ValidationContext.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `ctx` | [`ExecutionContext`](ExecutionContext.md) |

#### Returns

[`ValidationContext`](ValidationContext.md)

#### Defined in

src/question.ts:188
