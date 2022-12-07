[anketa-core](../README.md) / [Exports](../modules.md) / Item

# Class: Item

## Hierarchy

- [`Identifiable`](Identifiable.md)

  ↳ **`Item`**

  ↳↳ [`Question`](Question.md)

## Table of contents

### Constructors

- [constructor](Item.md#constructor)

### Properties

- [\_id](Item.md#_id)
- [children](Item.md#children)
- [parent](Item.md#parent)
- [title](Item.md#title)
- [type](Item.md#type)

### Accessors

- [id](Item.md#id)

### Methods

- [addChild](Item.md#addchild)
- [containsChild](Item.md#containschild)
- [removeChild](Item.md#removechild)

## Constructors

### constructor

• **new Item**(`id`, `type`, `title`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |
| `type` | [`ItemType`](../enums/ItemType.md) |
| `title` | `string` \| [`Text`](Text.md) |

#### Overrides

[Identifiable](Identifiable.md).[constructor](Identifiable.md#constructor)

#### Defined in

src/item.ts:19

## Properties

### \_id

• **\_id**: `string`

#### Inherited from

[Identifiable](Identifiable.md).[_id](Identifiable.md#_id)

#### Defined in

src/identifiable.ts:7

___

### children

• **children**: [`HierarchyObjectCollection`](HierarchyObjectCollection.md)<[`Item`](Item.md)\>

#### Defined in

src/item.ts:17

___

### parent

• **parent**: `undefined` \| [`Item`](Item.md)

#### Defined in

src/item.ts:16

___

### title

• **title**: [`Text`](Text.md)

#### Defined in

src/item.ts:15

___

### type

• `Readonly` **type**: [`ItemType`](../enums/ItemType.md)

#### Defined in

src/item.ts:14

## Accessors

### id

• `get` **id**(): `string`

#### Returns

`string`

#### Inherited from

Identifiable.id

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

Identifiable.id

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

#### Defined in

src/item.ts:47
