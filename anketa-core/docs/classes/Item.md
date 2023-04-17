[anketa-core](../README.md) / [Exports](../modules.md) / Item

# Class: Item

## Hierarchy

- [`HierarchyObject`](HierarchyObject.md)<[`Item`](Item.md)\>

  ↳ **`Item`**

  ↳↳ [`Group`](Group.md)

  ↳↳ [`Catalog`](Catalog.md)

  ↳↳ [`Question`](Question.md)

## Implements

- [`Serializable`](../interfaces/Serializable.md)

## Table of contents

### Constructors

- [constructor](Item.md#constructor)

### Properties

- [\_id](Item.md#_id)
- [\_title](Item.md#_title)
- [\_type](Item.md#_type)
- [attributes](Item.md#attributes)
- [children](Item.md#children)
- [isHierarchyObject](Item.md#ishierarchyobject)
- [parent](Item.md#parent)

### Accessors

- [id](Item.md#id)
- [path](Item.md#path)
- [title](Item.md#title)
- [type](Item.md#type)

### Methods

- [addChild](Item.md#addchild)
- [containsChild](Item.md#containschild)
- [inPath](Item.md#inpath)
- [item](Item.md#item)
- [read](Item.md#read)
- [removeChild](Item.md#removechild)
- [save](Item.md#save)

## Constructors

### constructor

• **new Item**(`id`, `type`, `title`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |
| `type` | [`ItemType`](../enums/ItemType.md) |
| `title` | [`TextMessage`](../modules.md#textmessage) |

#### Overrides

[HierarchyObject](HierarchyObject.md).[constructor](HierarchyObject.md#constructor)

#### Defined in

src/item.ts:13

## Properties

### \_id

• **\_id**: `string`

#### Inherited from

[HierarchyObject](HierarchyObject.md).[_id](HierarchyObject.md#_id)

#### Defined in

src/base/identifiable.ts:14

___

### \_title

• `Private` **\_title**: [`TextMessage`](../modules.md#textmessage)

#### Defined in

src/item.ts:10

___

### \_type

• **\_type**: [`ItemType`](../enums/ItemType.md)

#### Defined in

src/item.ts:9

___

### attributes

• `Readonly` **attributes**: `Map`<`string`, `any`\>

#### Defined in

src/item.ts:11

___

### children

• **children**: [`HierarchyObjectCollection`](HierarchyObjectCollection.md)<[`Item`](Item.md)\>

#### Inherited from

[HierarchyObject](HierarchyObject.md).[children](HierarchyObject.md#children)

#### Defined in

src/base/hierachical.ts:18

___

### isHierarchyObject

• `Readonly` **isHierarchyObject**: `boolean` = `true`

#### Inherited from

[HierarchyObject](HierarchyObject.md).[isHierarchyObject](HierarchyObject.md#ishierarchyobject)

#### Defined in

src/base/hierachical.ts:19

___

### parent

• **parent**: `undefined` \| [`Item`](Item.md)

#### Inherited from

[HierarchyObject](HierarchyObject.md).[parent](HierarchyObject.md#parent)

#### Defined in

src/base/hierachical.ts:17

## Accessors

### id

• `get` **id**(): `string`

#### Returns

`string`

#### Inherited from

HierarchyObject.id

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

HierarchyObject.id

#### Defined in

src/base/identifiable.ts:39

___

### path

• `get` **path**(): `string`

#### Returns

`string`

#### Inherited from

HierarchyObject.path

#### Defined in

src/base/hierachical.ts:103

___

### title

• `get` **title**(): [`TextMessage`](../modules.md#textmessage)

#### Returns

[`TextMessage`](../modules.md#textmessage)

#### Defined in

src/item.ts:37

• `set` **title**(`title`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `title` | [`TextMessage`](../modules.md#textmessage) |

#### Returns

`void`

#### Defined in

src/item.ts:48

___

### type

• `get` **type**(): [`ItemType`](../enums/ItemType.md)

#### Returns

[`ItemType`](../enums/ItemType.md)

#### Defined in

src/item.ts:92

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

[HierarchyObject](HierarchyObject.md).[addChild](HierarchyObject.md#addchild)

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

[HierarchyObject](HierarchyObject.md).[containsChild](HierarchyObject.md#containschild)

#### Defined in

src/base/hierachical.ts:60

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

[HierarchyObject](HierarchyObject.md).[inPath](HierarchyObject.md#inpath)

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

#### Defined in

src/item.ts:24

___

### read

▸ **read**(`o`): [`Item`](Item.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`Item`](Item.md)

#### Implementation of

Serializable.read

#### Overrides

[HierarchyObject](HierarchyObject.md).[read](HierarchyObject.md#read)

#### Defined in

src/item.ts:52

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

[HierarchyObject](HierarchyObject.md).[removeChild](HierarchyObject.md#removechild)

#### Defined in

src/base/hierachical.ts:74

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Implementation of

Serializable.save

#### Overrides

[HierarchyObject](HierarchyObject.md).[save](HierarchyObject.md#save)

#### Defined in

src/item.ts:76
