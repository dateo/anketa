[anketa-core](../README.md) / [Exports](../modules.md) / LikertScale

# Class: LikertScale

## Hierarchy

- `Map`<`string`, [`TextMessage`](../modules.md#textmessage)\>

  ↳ **`LikertScale`**

## Table of contents

### Constructors

- [constructor](LikertScale.md#constructor)

### Properties

- [[toStringTag]](LikertScale.md#[tostringtag])
- [size](LikertScale.md#size)
- [[species]](LikertScale.md#[species])
- [agreement\_5](LikertScale.md#agreement_5)
- [degree\_of\_fulfillment\_6](LikertScale.md#degree_of_fulfillment_6)
- [protection\_level\_4](LikertScale.md#protection_level_4)

### Methods

- [[iterator]](LikertScale.md#[iterator])
- [clear](LikertScale.md#clear)
- [delete](LikertScale.md#delete)
- [entries](LikertScale.md#entries)
- [forEach](LikertScale.md#foreach)
- [get](LikertScale.md#get)
- [has](LikertScale.md#has)
- [keys](LikertScale.md#keys)
- [set](LikertScale.md#set)
- [values](LikertScale.md#values)
- [addScaleOption](LikertScale.md#addscaleoption)

## Constructors

### constructor

• **new LikertScale**(`entries?`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `entries?` | ``null`` \| readonly readonly [`string`, [`TextMessage`](../modules.md#textmessage)][] |

#### Inherited from

Map<string, TextMessage\>.constructor

#### Defined in

node_modules/typescript/lib/lib.es2015.collection.d.ts:53

• **new LikertScale**(`iterable?`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `iterable?` | ``null`` \| `Iterable`<readonly [`string`, [`TextMessage`](../modules.md#textmessage)]\> |

#### Inherited from

Map<string, TextMessage\>.constructor

#### Defined in

node_modules/typescript/lib/lib.es2015.iterable.d.ts:161

## Properties

### [toStringTag]

• `Readonly` **[toStringTag]**: `string`

#### Inherited from

Map.\_\_@toStringTag@490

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

Map.\_\_@species@813

#### Defined in

node_modules/typescript/lib/lib.es2015.symbol.wellknown.d.ts:317

___

### agreement\_5

▪ `Static` `Readonly` **agreement\_5**: `string`

#### Defined in

src/i18n/likert_scale.ts:6

___

### degree\_of\_fulfillment\_6

▪ `Static` `Readonly` **degree\_of\_fulfillment\_6**: `string`

#### Defined in

src/i18n/likert_scale.ts:10

___

### protection\_level\_4

▪ `Static` `Readonly` **protection\_level\_4**: `string`

#### Defined in

src/i18n/likert_scale.ts:8

## Methods

### [iterator]

▸ **[iterator]**(): `IterableIterator`<[`string`, [`TextMessage`](../modules.md#textmessage)]\>

Returns an iterable of entries in the map.

#### Returns

`IterableIterator`<[`string`, [`TextMessage`](../modules.md#textmessage)]\>

#### Inherited from

Map.\_\_@iterator@47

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

▸ **entries**(): `IterableIterator`<[`string`, [`TextMessage`](../modules.md#textmessage)]\>

Returns an iterable of key, value pairs for every entry in the map.

#### Returns

`IterableIterator`<[`string`, [`TextMessage`](../modules.md#textmessage)]\>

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
| `callbackfn` | (`value`: [`TextMessage`](../modules.md#textmessage), `key`: `string`, `map`: `Map`<`string`, [`TextMessage`](../modules.md#textmessage)\>) => `void` |
| `thisArg?` | `any` |

#### Returns

`void`

#### Inherited from

Map.forEach

#### Defined in

node_modules/typescript/lib/lib.es2015.collection.d.ts:31

___

### get

▸ **get**(`key`): `undefined` \| [`TextMessage`](../modules.md#textmessage)

Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |

#### Returns

`undefined` \| [`TextMessage`](../modules.md#textmessage)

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

▸ **set**(`key`, `value`): [`LikertScale`](LikertScale.md)

Adds a new element with a specified key and value to the Map. If an element with the same key already exists, the element will be updated.

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |
| `value` | [`TextMessage`](../modules.md#textmessage) |

#### Returns

[`LikertScale`](LikertScale.md)

#### Inherited from

Map.set

#### Defined in

node_modules/typescript/lib/lib.es2015.collection.d.ts:44

___

### values

▸ **values**(): `IterableIterator`<[`TextMessage`](../modules.md#textmessage)\>

Returns an iterable of values in the map

#### Returns

`IterableIterator`<[`TextMessage`](../modules.md#textmessage)\>

#### Inherited from

Map.values

#### Defined in

node_modules/typescript/lib/lib.es2015.iterable.d.ts:136

___

### addScaleOption

▸ `Static` **addScaleOption**(`baseId`, `translations`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `baseId` | `string` |
| `translations` | [`Translations`](../modules.md#translations) |

#### Returns

`void`

#### Defined in

src/i18n/likert_scale.ts:12
