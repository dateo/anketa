[anketa-core](../README.md) / [Exports](../modules.md) / OpenQuestion

# Class: OpenQuestion

## Hierarchy

- [`Question`](Question.md)

  ↳ **`OpenQuestion`**

## Table of contents

### Constructors

- [constructor](OpenQuestion.md#constructor)

### Properties

- [\_id](OpenQuestion.md#_id)
- [children](OpenQuestion.md#children)
- [description](OpenQuestion.md#description)
- [help](OpenQuestion.md#help)
- [parent](OpenQuestion.md#parent)
- [questionType](OpenQuestion.md#questiontype)
- [rank](OpenQuestion.md#rank)
- [title](OpenQuestion.md#title)
- [type](OpenQuestion.md#type)

### Accessors

- [id](OpenQuestion.md#id)

### Methods

- [addChild](OpenQuestion.md#addchild)
- [containsChild](OpenQuestion.md#containschild)
- [removeChild](OpenQuestion.md#removechild)

## Constructors

### constructor

• **new OpenQuestion**(`id`, `title`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |
| `title` | `string` \| [`Text`](Text.md) |

#### Overrides

[Question](Question.md).[constructor](Question.md#constructor)

#### Defined in

src/open_question.ts:5

## Properties

### \_id

• **\_id**: `string`

#### Inherited from

[Question](Question.md).[_id](Question.md#_id)

#### Defined in

src/identifiable.ts:7

___

### children

• **children**: [`HierarchyObjectCollection`](HierarchyObjectCollection.md)<[`Item`](Item.md)\>

#### Inherited from

[Question](Question.md).[children](Question.md#children)

#### Defined in

src/item.ts:17

___

### description

• `Optional` **description**: [`Text`](Text.md)

longer description additonally to the title

#### Inherited from

[Question](Question.md).[description](Question.md#description)

#### Defined in

src/question.ts:17

___

### help

• `Optional` **help**: [`Text`](Text.md)

optional help message

#### Inherited from

[Question](Question.md).[help](Question.md#help)

#### Defined in

src/question.ts:19

___

### parent

• **parent**: `undefined` \| [`Item`](Item.md)

#### Inherited from

[Question](Question.md).[parent](Question.md#parent)

#### Defined in

src/item.ts:16

___

### questionType

• `Readonly` **questionType**: [`QuestionType`](../enums/QuestionType.md)

#### Inherited from

[Question](Question.md).[questionType](Question.md#questiontype)

#### Defined in

src/question.ts:15

___

### rank

• **rank**: `number` = `0`

ordinal rank

#### Inherited from

[Question](Question.md).[rank](Question.md#rank)

#### Defined in

src/question.ts:21

___

### title

• **title**: [`Text`](Text.md)

#### Inherited from

[Question](Question.md).[title](Question.md#title)

#### Defined in

src/item.ts:15

___

### type

• `Readonly` **type**: [`ItemType`](../enums/ItemType.md)

#### Inherited from

[Question](Question.md).[type](Question.md#type)

#### Defined in

src/item.ts:14

## Accessors

### id

• `get` **id**(): `string`

#### Returns

`string`

#### Inherited from

Question.id

#### Defined in

src/identifiable.ts:13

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

src/identifiable.ts:16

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

src/item.ts:30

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

src/item.ts:38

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

src/item.ts:47
