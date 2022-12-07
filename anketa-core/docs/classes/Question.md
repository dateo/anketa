[anketa-core](../README.md) / [Exports](../modules.md) / Question

# Class: Question

## Hierarchy

- [`Item`](Item.md)

  ↳ **`Question`**

  ↳↳ [`OpenQuestion`](OpenQuestion.md)

## Table of contents

### Constructors

- [constructor](Question.md#constructor)

### Properties

- [\_id](Question.md#_id)
- [children](Question.md#children)
- [description](Question.md#description)
- [help](Question.md#help)
- [parent](Question.md#parent)
- [questionType](Question.md#questiontype)
- [rank](Question.md#rank)
- [title](Question.md#title)
- [type](Question.md#type)

### Accessors

- [id](Question.md#id)

### Methods

- [addChild](Question.md#addchild)
- [containsChild](Question.md#containschild)
- [removeChild](Question.md#removechild)

## Constructors

### constructor

• **new Question**(`id`, `type`, `title`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |
| `type` | [`QuestionType`](../enums/QuestionType.md) |
| `title` | `string` \| [`Text`](Text.md) |

#### Overrides

[Item](Item.md).[constructor](Item.md#constructor)

#### Defined in

src/question.ts:23

## Properties

### \_id

• **\_id**: `string`

#### Inherited from

[Item](Item.md).[_id](Item.md#_id)

#### Defined in

src/identifiable.ts:7

___

### children

• **children**: [`HierarchyObjectCollection`](HierarchyObjectCollection.md)<[`Item`](Item.md)\>

#### Inherited from

[Item](Item.md).[children](Item.md#children)

#### Defined in

src/item.ts:17

___

### description

• `Optional` **description**: [`Text`](Text.md)

longer description additonally to the title

#### Defined in

src/question.ts:17

___

### help

• `Optional` **help**: [`Text`](Text.md)

optional help message

#### Defined in

src/question.ts:19

___

### parent

• **parent**: `undefined` \| [`Item`](Item.md)

#### Inherited from

[Item](Item.md).[parent](Item.md#parent)

#### Defined in

src/item.ts:16

___

### questionType

• `Readonly` **questionType**: [`QuestionType`](../enums/QuestionType.md)

#### Defined in

src/question.ts:15

___

### rank

• **rank**: `number` = `0`

ordinal rank

#### Defined in

src/question.ts:21

___

### title

• **title**: [`Text`](Text.md)

#### Inherited from

[Item](Item.md).[title](Item.md#title)

#### Defined in

src/item.ts:15

___

### type

• `Readonly` **type**: [`ItemType`](../enums/ItemType.md)

#### Inherited from

[Item](Item.md).[type](Item.md#type)

#### Defined in

src/item.ts:14

## Accessors

### id

• `get` **id**(): `string`

#### Returns

`string`

#### Inherited from

Item.id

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

Item.id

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

[Item](Item.md).[addChild](Item.md#addchild)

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

[Item](Item.md).[containsChild](Item.md#containschild)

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

[Item](Item.md).[removeChild](Item.md#removechild)

#### Defined in

src/item.ts:47
