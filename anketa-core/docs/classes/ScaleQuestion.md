[anketa-core](../README.md) / [Exports](../modules.md) / ScaleQuestion

# Class: ScaleQuestion

## Hierarchy

- [`NumericQuestion`](NumericQuestion.md)

  ↳ **`ScaleQuestion`**

## Table of contents

### Constructors

- [constructor](ScaleQuestion.md#constructor)

### Properties

- [\_id](ScaleQuestion.md#_id)
- [\_type](ScaleQuestion.md#_type)
- [\_validator](ScaleQuestion.md#_validator)
- [attributes](ScaleQuestion.md#attributes)
- [children](ScaleQuestion.md#children)
- [description](ScaleQuestion.md#description)
- [evaluationId](ScaleQuestion.md#evaluationid)
- [factEvaluator](ScaleQuestion.md#factevaluator)
- [help](ScaleQuestion.md#help)
- [isHierarchyObject](ScaleQuestion.md#ishierarchyobject)
- [parent](ScaleQuestion.md#parent)
- [placeholder](ScaleQuestion.md#placeholder)
- [questionType](ScaleQuestion.md#questiontype)
- [readonly](ScaleQuestion.md#readonly)
- [readonlyEvaluator](ScaleQuestion.md#readonlyevaluator)
- [required](ScaleQuestion.md#required)
- [requiredEvaluator](ScaleQuestion.md#requiredevaluator)
- [step](ScaleQuestion.md#step)
- [visible](ScaleQuestion.md#visible)
- [visibleEvaluator](ScaleQuestion.md#visibleevaluator)
- [DEFAULT\_VALIDATOR](ScaleQuestion.md#default_validator)

### Accessors

- [decimals](ScaleQuestion.md#decimals)
- [fact](ScaleQuestion.md#fact)
- [id](ScaleQuestion.md#id)
- [max](ScaleQuestion.md#max)
- [min](ScaleQuestion.md#min)
- [path](ScaleQuestion.md#path)
- [title](ScaleQuestion.md#title)
- [type](ScaleQuestion.md#type)
- [validator](ScaleQuestion.md#validator)

### Methods

- [addChild](ScaleQuestion.md#addchild)
- [containsChild](ScaleQuestion.md#containschild)
- [getValidator](ScaleQuestion.md#getvalidator)
- [inPath](ScaleQuestion.md#inpath)
- [item](ScaleQuestion.md#item)
- [read](ScaleQuestion.md#read)
- [removeChild](ScaleQuestion.md#removechild)
- [save](ScaleQuestion.md#save)
- [setFactValue](ScaleQuestion.md#setfactvalue)
- [validate](ScaleQuestion.md#validate)

## Constructors

### constructor

• **new ScaleQuestion**(`id`, `title`, `validator?`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |
| `title` | [`TextMessage`](../modules.md#textmessage) |
| `validator?` | [`NumericValidator`](NumericValidator.md) |

#### Overrides

[NumericQuestion](NumericQuestion.md).[constructor](NumericQuestion.md#constructor)

#### Defined in

src/scale_question.ts:9

## Properties

### \_id

• **\_id**: `string`

#### Inherited from

[NumericQuestion](NumericQuestion.md).[_id](NumericQuestion.md#_id)

#### Defined in

src/base/identifiable.ts:14

___

### \_type

• **\_type**: [`ItemType`](../enums/ItemType.md)

#### Inherited from

[NumericQuestion](NumericQuestion.md).[_type](NumericQuestion.md#_type)

#### Defined in

src/item.ts:9

___

### \_validator

• `Optional` **\_validator**: [`Validator`](Validator.md)

#### Inherited from

[NumericQuestion](NumericQuestion.md).[_validator](NumericQuestion.md#_validator)

#### Defined in

src/question.ts:34

___

### attributes

• `Readonly` **attributes**: `Map`<`string`, `any`\>

#### Inherited from

[NumericQuestion](NumericQuestion.md).[attributes](NumericQuestion.md#attributes)

#### Defined in

src/item.ts:11

___

### children

• **children**: [`HierarchyObjectCollection`](HierarchyObjectCollection.md)<[`Item`](Item.md)\>

#### Inherited from

[NumericQuestion](NumericQuestion.md).[children](NumericQuestion.md#children)

#### Defined in

src/base/hierachical.ts:18

___

### description

• `Optional` **description**: [`TextMessage`](../modules.md#textmessage)

longer description additonally to the title

#### Inherited from

[NumericQuestion](NumericQuestion.md).[description](NumericQuestion.md#description)

#### Defined in

src/question.ts:17

___

### evaluationId

• **evaluationId**: `number` = `0`

#### Inherited from

[NumericQuestion](NumericQuestion.md).[evaluationId](NumericQuestion.md#evaluationid)

#### Defined in

src/question.ts:32

___

### factEvaluator

• `Optional` **factEvaluator**: [`Evaluator`](Evaluator.md)<`number`\>

#### Inherited from

[NumericQuestion](NumericQuestion.md).[factEvaluator](NumericQuestion.md#factevaluator)

#### Defined in

src/question.ts:36

___

### help

• `Optional` **help**: [`TextMessage`](../modules.md#textmessage)

optional help message

#### Inherited from

[NumericQuestion](NumericQuestion.md).[help](NumericQuestion.md#help)

#### Defined in

src/question.ts:19

___

### isHierarchyObject

• `Readonly` **isHierarchyObject**: `boolean` = `true`

#### Inherited from

[NumericQuestion](NumericQuestion.md).[isHierarchyObject](NumericQuestion.md#ishierarchyobject)

#### Defined in

src/base/hierachical.ts:19

___

### parent

• **parent**: `undefined` \| [`Item`](Item.md)

#### Inherited from

[NumericQuestion](NumericQuestion.md).[parent](NumericQuestion.md#parent)

#### Defined in

src/base/hierachical.ts:17

___

### placeholder

• `Optional` **placeholder**: [`TextMessage`](../modules.md#textmessage)

optional placeholder message

#### Inherited from

[NumericQuestion](NumericQuestion.md).[placeholder](NumericQuestion.md#placeholder)

#### Defined in

src/question.ts:21

___

### questionType

• **questionType**: [`QuestionType`](../enums/QuestionType.md)

#### Inherited from

[NumericQuestion](NumericQuestion.md).[questionType](NumericQuestion.md#questiontype)

#### Defined in

src/question.ts:15

___

### readonly

• **readonly**: `boolean` = `false`

#### Inherited from

[NumericQuestion](NumericQuestion.md).[readonly](NumericQuestion.md#readonly)

#### Defined in

src/question.ts:30

___

### readonlyEvaluator

• `Optional` **readonlyEvaluator**: [`Evaluator`](Evaluator.md)<`boolean`\>

#### Inherited from

[NumericQuestion](NumericQuestion.md).[readonlyEvaluator](NumericQuestion.md#readonlyevaluator)

#### Defined in

src/question.ts:29

___

### required

• **required**: `boolean` = `true`

#### Inherited from

[NumericQuestion](NumericQuestion.md).[required](NumericQuestion.md#required)

#### Defined in

src/question.ts:27

___

### requiredEvaluator

• `Optional` **requiredEvaluator**: [`Evaluator`](Evaluator.md)<`boolean`\>

#### Inherited from

[NumericQuestion](NumericQuestion.md).[requiredEvaluator](NumericQuestion.md#requiredevaluator)

#### Defined in

src/question.ts:26

___

### step

• **step**: `number` = `1`

#### Defined in

src/scale_question.ts:7

___

### visible

• **visible**: `boolean` = `true`

#### Inherited from

[NumericQuestion](NumericQuestion.md).[visible](NumericQuestion.md#visible)

#### Defined in

src/question.ts:24

___

### visibleEvaluator

• `Optional` **visibleEvaluator**: [`Evaluator`](Evaluator.md)<`boolean`\>

#### Inherited from

[NumericQuestion](NumericQuestion.md).[visibleEvaluator](NumericQuestion.md#visibleevaluator)

#### Defined in

src/question.ts:23

___

### DEFAULT\_VALIDATOR

▪ `Static` `Readonly` **DEFAULT\_VALIDATOR**: [`TextValidator`](TextValidator.md)

#### Inherited from

[NumericQuestion](NumericQuestion.md).[DEFAULT_VALIDATOR](NumericQuestion.md#default_validator)

#### Defined in

src/question.ts:14

## Accessors

### decimals

• `get` **decimals**(): `number`

#### Returns

`number`

#### Defined in

src/scale_question.ts:55

___

### fact

• `get` **fact**(): [`Fact`](Fact.md)<`T`\>

#### Returns

[`Fact`](Fact.md)<`T`\>

#### Inherited from

NumericQuestion.fact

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

NumericQuestion.fact

#### Defined in

src/question.ts:199

___

### id

• `get` **id**(): `string`

#### Returns

`string`

#### Inherited from

NumericQuestion.id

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

NumericQuestion.id

#### Defined in

src/base/identifiable.ts:39

___

### max

• `get` **max**(): `number`

#### Returns

`number`

#### Defined in

src/scale_question.ts:51

___

### min

• `get` **min**(): `number`

#### Returns

`number`

#### Defined in

src/scale_question.ts:47

___

### path

• `get` **path**(): `string`

#### Returns

`string`

#### Inherited from

NumericQuestion.path

#### Defined in

src/base/hierachical.ts:103

___

### title

• `get` **title**(): [`TextMessage`](../modules.md#textmessage)

#### Returns

[`TextMessage`](../modules.md#textmessage)

#### Inherited from

NumericQuestion.title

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

NumericQuestion.title

#### Defined in

src/item.ts:48

___

### type

• `get` **type**(): [`ItemType`](../enums/ItemType.md)

#### Returns

[`ItemType`](../enums/ItemType.md)

#### Inherited from

NumericQuestion.type

#### Defined in

src/item.ts:92

___

### validator

• `get` **validator**(): [`NumericValidator`](NumericValidator.md)

#### Returns

[`NumericValidator`](NumericValidator.md)

#### Overrides

NumericQuestion.validator

#### Defined in

src/scale_question.ts:39

• `set` **validator**(`validator`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `validator` | [`NumericValidator`](NumericValidator.md) |

#### Returns

`void`

#### Overrides

NumericQuestion.validator

#### Defined in

src/scale_question.ts:43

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

[NumericQuestion](NumericQuestion.md).[addChild](NumericQuestion.md#addchild)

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

[NumericQuestion](NumericQuestion.md).[containsChild](NumericQuestion.md#containschild)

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

#### Inherited from

[NumericQuestion](NumericQuestion.md).[getValidator](NumericQuestion.md#getvalidator)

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

[NumericQuestion](NumericQuestion.md).[inPath](NumericQuestion.md#inpath)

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

[NumericQuestion](NumericQuestion.md).[item](NumericQuestion.md#item)

#### Defined in

src/item.ts:24

___

### read

▸ **read**(`o`): [`ScaleQuestion`](ScaleQuestion.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`ScaleQuestion`](ScaleQuestion.md)

#### Overrides

[NumericQuestion](NumericQuestion.md).[read](NumericQuestion.md#read)

#### Defined in

src/scale_question.ts:21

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

[NumericQuestion](NumericQuestion.md).[removeChild](NumericQuestion.md#removechild)

#### Defined in

src/base/hierachical.ts:74

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Overrides

[NumericQuestion](NumericQuestion.md).[save](NumericQuestion.md#save)

#### Defined in

src/scale_question.ts:31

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

[NumericQuestion](NumericQuestion.md).[setFactValue](NumericQuestion.md#setfactvalue)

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

#### Inherited from

[NumericQuestion](NumericQuestion.md).[validate](NumericQuestion.md#validate)

#### Defined in

src/question.ts:188
