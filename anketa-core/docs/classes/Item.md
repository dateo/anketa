[anketa-core](../README.md) / [Exports](../modules.md) / Item

# Class: Item

## Hierarchy

- [`Identifiable`](Identifiable.md)

  ↳ **`Item`**

## Table of contents

### Constructors

- [constructor](Item.md#constructor)

### Properties

- [\_id](Item.md#_id)
- [\_type](Item.md#_type)
- [children](Item.md#children)
- [parent](Item.md#parent)
- [title](Item.md#title)

### Accessors

- [id](Item.md#id)
- [type](Item.md#type)

### Methods

- [addChild](Item.md#addchild)
- [removeChild](Item.md#removechild)

## Constructors

### constructor

• **new Item**(`id`, `type`, `title`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |
| `type` | `string` |
| `title` | `string` \| [`Text`](Text.md) |

#### Overrides

[Identifiable](Identifiable.md).[constructor](Identifiable.md#constructor)

#### Defined in

src/item.ts:11

## Properties

### \_id

• **\_id**: `string`

#### Inherited from

[Identifiable](Identifiable.md).[_id](Identifiable.md#_id)

#### Defined in

src/identifiable.ts:7

___

### \_type

• **\_type**: `string`

#### Defined in

src/item.ts:6

___

### children

• **children**: [`ItemCollection`](ItemCollection.md)<[`Item`](Item.md)\>

#### Defined in

src/item.ts:9

___

### parent

• **parent**: `undefined` \| [`Item`](Item.md)

#### Defined in

src/item.ts:8

___

### title

• **title**: [`Text`](Text.md)

#### Defined in

src/item.ts:7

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

___

### type

• `get` **type**(): `string`

#### Returns

`string`

#### Defined in

src/item.ts:22

• `set` **type**(`type`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `type` | `string` |

#### Returns

`void`

#### Defined in

src/item.ts:25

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

src/item.ts:32

___

### removeChild

▸ **removeChild**(`child`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `child` | [`Item`](Item.md) |

#### Returns

`void`

#### Defined in

src/item.ts:40
