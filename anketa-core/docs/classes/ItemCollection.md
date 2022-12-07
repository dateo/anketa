[anketa-core](../README.md) / [Exports](../modules.md) / HierarchyObjectCollection

# Class: HierarchyObjectCollection<T\>

## Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends [`Item`](Item.md) |

## Hierarchy

- `Map`<`string`, `T`\>

  ↳ **`HierarchyObjectCollection`**

## Table of contents

### Constructors

- [constructor](HierarchyObjectCollection.md#constructor)

### Properties

- [[toStringTag]](HierarchyObjectCollection.md#[tostringtag])
- [size](HierarchyObjectCollection.md#size)
- [[species]](HierarchyObjectCollection.md#[species])

### Methods

- [[iterator]](HierarchyObjectCollection.md#[iterator])
- [clear](HierarchyObjectCollection.md#clear)
- [delete](HierarchyObjectCollection.md#delete)
- [entries](HierarchyObjectCollection.md#entries)
- [forEach](HierarchyObjectCollection.md#foreach)
- [get](HierarchyObjectCollection.md#get)
- [has](HierarchyObjectCollection.md#has)
- [keys](HierarchyObjectCollection.md#keys)
- [set](HierarchyObjectCollection.md#set)
- [values](HierarchyObjectCollection.md#values)

## Constructors

### constructor

• **new HierarchyObjectCollection**<`T`\>(`entries?`)

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends [`Item`](Item.md)<`T`\> |

#### Parameters

| Name | Type |
| :------ | :------ |
| `entries?` | ``null`` \| readonly readonly [`string`, `T`][] |

#### Inherited from

Map<string,T\>.constructor

#### Defined in

node_modules/typescript/lib/lib.es2015.collection.d.ts:53

• **new HierarchyObjectCollection**<`T`\>(`iterable?`)

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends [`Item`](Item.md)<`T`\> |

#### Parameters

| Name | Type |
| :------ | :------ |
| `iterable?` | ``null`` \| `Iterable`<readonly [`string`, `T`]\> |

#### Inherited from

Map<string,T\>.constructor

#### Defined in

node_modules/typescript/lib/lib.es2015.iterable.d.ts:161

## Properties

### [toStringTag]

• `Readonly` **[toStringTag]**: `string`

#### Inherited from

Map.\_\_@toStringTag@195

#### Defined in

node_modules/typescript/lib/lib.es2015.symbol.wellknown.d.ts:135

___

### size

• `Readonly` **size**: `number`

#### Inherited from

Map.size

#### Defined in

node_modules/typescript/lib/lib.es2015.collection.d.ts:48

___

### [species]

▪ `Static` `Readonly` **[species]**: `MapConstructor`

#### Inherited from

Map.\_\_@species@11

#### Defined in

node_modules/typescript/lib/lib.es2015.symbol.wellknown.d.ts:317

## Methods

### [iterator]

▸ **[iterator]**(): `IterableIterator`<[`string`, `T`]\>

Returns an iterable of entries in the map.

#### Returns

`IterableIterator`<[`string`, `T`]\>

#### Inherited from

Map.\_\_@iterator@35

#### Defined in

node_modules/typescript/lib/lib.es2015.iterable.d.ts:121

___

### clear

▸ **clear**(): `void`

#### Returns

`void`

#### Inherited from

Map.clear

#### Defined in

node_modules/typescript/lib/lib.es2015.collection.d.ts:23

___

### delete

▸ **delete**(`key`): `boolean`

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |

#### Returns

`boolean`

true if an element in the Map existed and has been removed, or false if the element does not exist.

#### Inherited from

Map.delete

#### Defined in

node_modules/typescript/lib/lib.es2015.collection.d.ts:27

___

### entries

▸ **entries**(): `IterableIterator`<[`string`, `T`]\>

Returns an iterable of key, value pairs for every entry in the map.

#### Returns

`IterableIterator`<[`string`, `T`]\>

#### Inherited from

Map.entries

#### Defined in

node_modules/typescript/lib/lib.es2015.iterable.d.ts:126

___

### forEach

▸ **forEach**(`callbackfn`, `thisArg?`): `void`

Executes a provided function once per each key/value pair in the Map, in insertion order.

#### Parameters

| Name | Type |
| :------ | :------ |
| `callbackfn` | (`value`: `T`, `key`: `string`, `map`: `Map`<`string`, `T`\>) => `void` |
| `thisArg?` | `any` |

#### Returns

`void`

#### Inherited from

Map.forEach

#### Defined in

node_modules/typescript/lib/lib.es2015.collection.d.ts:31

___

### get

▸ **get**(`key`): `undefined` \| `T`

Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |

#### Returns

`undefined` \| `T`

Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.

#### Inherited from

Map.get

#### Defined in

node_modules/typescript/lib/lib.es2015.collection.d.ts:36

___

### has

▸ **has**(`key`): `boolean`

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |

#### Returns

`boolean`

boolean indicating whether an element with the specified key exists or not.

#### Inherited from

Map.has

#### Defined in

node_modules/typescript/lib/lib.es2015.collection.d.ts:40

___

### keys

▸ **keys**(): `IterableIterator`<`string`\>

Returns an iterable of keys in the map

#### Returns

`IterableIterator`<`string`\>

#### Inherited from

Map.keys

#### Defined in

node_modules/typescript/lib/lib.es2015.iterable.d.ts:131

___

### set

▸ **set**(`key`, `value`): [`HierarchyObjectCollection`](HierarchyObjectCollection.md)<`T`\>

Adds a new element with a specified key and value to the Map. If an element with the same key already exists, the element will be updated.

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |
| `value` | `T` |

#### Returns

[`HierarchyObjectCollection`](HierarchyObjectCollection.md)<`T`\>

#### Inherited from

Map.set

#### Defined in

node_modules/typescript/lib/lib.es2015.collection.d.ts:44

___

### values

▸ **values**(): `IterableIterator`<`T`\>

Returns an iterable of values in the map

#### Returns

`IterableIterator`<`T`\>

#### Inherited from

Map.values

#### Defined in

node_modules/typescript/lib/lib.es2015.iterable.d.ts:136
