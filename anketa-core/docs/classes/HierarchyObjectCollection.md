[anketa-core](../README.md) / [Exports](../modules.md) / HierarchyObjectCollection

# Class: HierarchyObjectCollection<T\>

## Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends [`Hierarchical`](../interfaces/Hierarchical.md) |

## Implements

- `Map`<`string`, [`Hierarchical`](../interfaces/Hierarchical.md)\>
- [`Serializable`](../interfaces/Serializable.md)

## Table of contents

### Constructors

- [constructor](HierarchyObjectCollection.md#constructor)

### Properties

- [[toStringTag]](HierarchyObjectCollection.md#[tostringtag])
- [isHierarchyCollection](HierarchyObjectCollection.md#ishierarchycollection)
- [items](HierarchyObjectCollection.md#items)
- [t](HierarchyObjectCollection.md#t)

### Accessors

- [deepSize](HierarchyObjectCollection.md#deepsize)
- [size](HierarchyObjectCollection.md#size)

### Methods

- [[iterator]](HierarchyObjectCollection.md#[iterator])
- [add](HierarchyObjectCollection.md#add)
- [clear](HierarchyObjectCollection.md#clear)
- [delete](HierarchyObjectCollection.md#delete)
- [entries](HierarchyObjectCollection.md#entries)
- [forAny](HierarchyObjectCollection.md#forany)
- [forEach](HierarchyObjectCollection.md#foreach)
- [get](HierarchyObjectCollection.md#get)
- [getFlatMap](HierarchyObjectCollection.md#getflatmap)
- [has](HierarchyObjectCollection.md#has)
- [keys](HierarchyObjectCollection.md#keys)
- [pathes](HierarchyObjectCollection.md#pathes)
- [read](HierarchyObjectCollection.md#read)
- [save](HierarchyObjectCollection.md#save)
- [set](HierarchyObjectCollection.md#set)
- [values](HierarchyObjectCollection.md#values)
- [load](HierarchyObjectCollection.md#load)

## Constructors

### constructor

• **new HierarchyObjectCollection**<`T`\>()

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends [`Hierarchical`](../interfaces/Hierarchical.md) |

#### Defined in

src/base/hierarchy_item_collection.ts:14

## Properties

### [toStringTag]

• **[toStringTag]**: `string` = `'ItemCollextion'`

#### Implementation of

Map.\_\_@toStringTag@490

#### Defined in

src/base/hierarchy_item_collection.ts:180

___

### isHierarchyCollection

• `Readonly` **isHierarchyCollection**: `boolean` = `true`

#### Defined in

src/base/hierarchy_item_collection.ts:11

___

### items

• `Private` `Readonly` **items**: `Map`<`string`, [`Hierarchical`](../interfaces/Hierarchical.md)\>

#### Defined in

src/base/hierarchy_item_collection.ts:10

___

### t

• **t**: () => `T`

#### Type declaration

• **new t**()

#### Defined in

src/base/hierarchy_item_collection.ts:12

## Accessors

### deepSize

• `get` **deepSize**(): `number`

#### Returns

`number`

#### Defined in

src/base/hierarchy_item_collection.ts:156

___

### size

• `get` **size**(): `number`

#### Returns

`number`

#### Implementation of

Map.size

#### Defined in

src/base/hierarchy_item_collection.ts:152

## Methods

### [iterator]

▸ **[iterator]**(): `IterableIterator`<[`string`, [`Hierarchical`](../interfaces/Hierarchical.md)]\>

#### Returns

`IterableIterator`<[`string`, [`Hierarchical`](../interfaces/Hierarchical.md)]\>

#### Implementation of

Map.\_\_@iterator@47

#### Defined in

src/base/hierarchy_item_collection.ts:176

___

### add

▸ **add**(`key`, `item`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |
| `item` | `T` |

#### Returns

`void`

#### Defined in

src/base/hierarchy_item_collection.ts:108

___

### clear

▸ **clear**(): `void`

#### Returns

`void`

#### Implementation of

Map.clear

#### Defined in

src/base/hierarchy_item_collection.ts:55

___

### delete

▸ **delete**(`key`): `boolean`

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |

#### Returns

`boolean`

#### Implementation of

Map.delete

#### Defined in

src/base/hierarchy_item_collection.ts:59

___

### entries

▸ **entries**(): `IterableIterator`<[`string`, [`Hierarchical`](../interfaces/Hierarchical.md)]\>

#### Returns

`IterableIterator`<[`string`, [`Hierarchical`](../interfaces/Hierarchical.md)]\>

#### Implementation of

Map.entries

#### Defined in

src/base/hierarchy_item_collection.ts:160

___

### forAny

▸ **forAny**(`callbackfn`, `thisArg?`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `callbackfn` | (`value`: [`Hierarchical`](../interfaces/Hierarchical.md), `key`: `string`, `map`: `Map`<`string`, [`Hierarchical`](../interfaces/Hierarchical.md)\>) => `void` |
| `thisArg?` | `any` |

#### Returns

`void`

#### Defined in

src/base/hierarchy_item_collection.ts:81

___

### forEach

▸ **forEach**(`callbackfn`, `thisArg?`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `callbackfn` | (`value`: [`Hierarchical`](../interfaces/Hierarchical.md), `key`: `string`, `map`: `Map`<`string`, [`Hierarchical`](../interfaces/Hierarchical.md)\>) => `void` |
| `thisArg?` | `any` |

#### Returns

`void`

#### Implementation of

Map.forEach

#### Defined in

src/base/hierarchy_item_collection.ts:86

___

### get

▸ **get**(`key`): `undefined` \| [`Hierarchical`](../interfaces/Hierarchical.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |

#### Returns

`undefined` \| [`Hierarchical`](../interfaces/Hierarchical.md)

#### Implementation of

Map.get

#### Defined in

src/base/hierarchy_item_collection.ts:90

___

### getFlatMap

▸ **getFlatMap**(`target?`): `Map`<`string`, `T`\>

#### Parameters

| Name | Type |
| :------ | :------ |
| `target?` | `Map`<`string`, `T`\> |

#### Returns

`Map`<`string`, `T`\>

#### Defined in

src/base/hierarchy_item_collection.ts:63

___

### has

▸ **has**(`key`): `boolean`

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |

#### Returns

`boolean`

#### Implementation of

Map.has

#### Defined in

src/base/hierarchy_item_collection.ts:130

___

### keys

▸ **keys**(): `IterableIterator`<`string`\>

#### Returns

`IterableIterator`<`string`\>

#### Implementation of

Map.keys

#### Defined in

src/base/hierarchy_item_collection.ts:164

___

### pathes

▸ **pathes**(): `IterableIterator`<`string`\>

#### Returns

`IterableIterator`<`string`\>

#### Defined in

src/base/hierarchy_item_collection.ts:168

___

### read

▸ **read**(`o`, `parent?`): [`HierarchyObjectCollection`](HierarchyObjectCollection.md)<`T`\>

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |
| `parent?` | `any` |

#### Returns

[`HierarchyObjectCollection`](HierarchyObjectCollection.md)<`T`\>

#### Implementation of

Serializable.read

#### Defined in

src/base/hierarchy_item_collection.ts:18

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Implementation of

Serializable.save

#### Defined in

src/base/hierarchy_item_collection.ts:38

___

### set

▸ **set**(`key`, `value`): [`HierarchyObjectCollection`](HierarchyObjectCollection.md)<`T`\>

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |
| `value` | `T` |

#### Returns

[`HierarchyObjectCollection`](HierarchyObjectCollection.md)<`T`\>

#### Implementation of

Map.set

#### Defined in

src/base/hierarchy_item_collection.ts:144

___

### values

▸ **values**(): `IterableIterator`<[`Hierarchical`](../interfaces/Hierarchical.md)\>

#### Returns

`IterableIterator`<[`Hierarchical`](../interfaces/Hierarchical.md)\>

#### Implementation of

Map.values

#### Defined in

src/base/hierarchy_item_collection.ts:172

___

### load

▸ `Static` **load**(`o`): [`HierarchyObjectCollection`](HierarchyObjectCollection.md)<[`Item`](Item.md)\>

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`HierarchyObjectCollection`](HierarchyObjectCollection.md)<[`Item`](Item.md)\>

#### Defined in

src/base/hierarchy_item_collection.ts:46
