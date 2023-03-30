[anketa-core](../README.md) / [Exports](../modules.md) / MessageCollection

# Class: MessageCollection

## Implements

- [`Serializable`](../interfaces/Serializable.md)

## Table of contents

### Constructors

- [constructor](MessageCollection.md#constructor)

### Properties

- [items](MessageCollection.md#items)
- [Global](MessageCollection.md#global)
- [cancel](MessageCollection.md#cancel)
- [edit](MessageCollection.md#edit)
- [lib\_name](MessageCollection.md#lib_name)
- [save](MessageCollection.md#save)

### Accessors

- [size](MessageCollection.md#size)

### Methods

- [add](MessageCollection.md#add)
- [entries](MessageCollection.md#entries)
- [get](MessageCollection.md#get)
- [getOptions](MessageCollection.md#getoptions)
- [has](MessageCollection.md#has)
- [keys](MessageCollection.md#keys)
- [messagesWithPrefix](MessageCollection.md#messageswithprefix)
- [read](MessageCollection.md#read)
- [readObject](MessageCollection.md#readobject)
- [save](MessageCollection.md#save-1)
- [set](MessageCollection.md#set)
- [setTranslations](MessageCollection.md#settranslations)
- [values](MessageCollection.md#values)

## Constructors

### constructor

• **new MessageCollection**()

#### Defined in

src/i18n/message_collections.ts:14

## Properties

### items

• **items**: `Map`<`string`, [`Message`](Message.md)\>

#### Defined in

src/i18n/message_collections.ts:8

___

### Global

▪ `Static` `Readonly` **Global**: [`MessageCollection`](MessageCollection.md)

#### Defined in

src/i18n/message_collections.ts:143

___

### cancel

▪ `Static` `Readonly` **cancel**: ``"default.cancel"``

#### Defined in

src/i18n/message_collections.ts:11

___

### edit

▪ `Static` `Readonly` **edit**: ``"default.edit"``

#### Defined in

src/i18n/message_collections.ts:10

___

### lib\_name

▪ `Static` `Readonly` **lib\_name**: ``"default.library"``

#### Defined in

src/i18n/message_collections.ts:9

___

### save

▪ `Static` `Readonly` **save**: ``"default.save"``

#### Defined in

src/i18n/message_collections.ts:12

## Accessors

### size

• `get` **size**(): `number`

#### Returns

`number`

#### Defined in

src/i18n/message_collections.ts:62

## Methods

### add

▸ **add**(`path`, `item`): `Map`<`string`, [`Message`](Message.md)\>

#### Parameters

| Name | Type |
| :------ | :------ |
| `path` | `string` |
| `item` | [`Message`](Message.md) |

#### Returns

`Map`<`string`, [`Message`](Message.md)\>

#### Defined in

src/i18n/message_collections.ts:44

___

### entries

▸ **entries**(): `IterableIterator`<[`string`, [`Message`](Message.md)]\>

#### Returns

`IterableIterator`<[`string`, [`Message`](Message.md)]\>

#### Defined in

src/i18n/message_collections.ts:66

___

### get

▸ **get**(`path`): `undefined` \| [`Message`](Message.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `path` | `string` |

#### Returns

`undefined` \| [`Message`](Message.md)

#### Defined in

src/i18n/message_collections.ts:36

___

### getOptions

▸ **getOptions**(`options`): [`OptionMap`](OptionMap.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `options` | [`Options`](../modules.md#options) |

#### Returns

[`OptionMap`](OptionMap.md)

#### Defined in

src/i18n/message_collections.ts:22

___

### has

▸ **has**(`path`): `boolean`

#### Parameters

| Name | Type |
| :------ | :------ |
| `path` | `string` |

#### Returns

`boolean`

#### Defined in

src/i18n/message_collections.ts:48

___

### keys

▸ **keys**(): `IterableIterator`<`string`\>

#### Returns

`IterableIterator`<`string`\>

#### Defined in

src/i18n/message_collections.ts:85

___

### messagesWithPrefix

▸ **messagesWithPrefix**(`prefix`): `Map`<`string`, [`Message`](Message.md)\>

#### Parameters

| Name | Type |
| :------ | :------ |
| `prefix` | `string` |

#### Returns

`Map`<`string`, [`Message`](Message.md)\>

#### Defined in

src/i18n/message_collections.ts:70

___

### read

▸ **read**(`o`): [`MessageCollection`](MessageCollection.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`MessageCollection`](MessageCollection.md)

#### Implementation of

Serializable.read

#### Defined in

src/i18n/message_collections.ts:116

___

### readObject

▸ **readObject**(`path`, `o`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `path` | `string` |
| `o` | `any` |

#### Returns

`void`

#### Defined in

src/i18n/message_collections.ts:93

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Implementation of

Serializable.save

#### Defined in

src/i18n/message_collections.ts:127

___

### set

▸ **set**(`path`, `value`): [`MessageCollection`](MessageCollection.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `path` | `string` |
| `value` | [`Message`](Message.md) |

#### Returns

[`MessageCollection`](MessageCollection.md)

#### Defined in

src/i18n/message_collections.ts:52

___

### setTranslations

▸ **setTranslations**(`path`, `translations`): [`MessageCollection`](MessageCollection.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `path` | `string` |
| `translations` | [`Translations`](../modules.md#translations) |

#### Returns

[`MessageCollection`](MessageCollection.md)

#### Defined in

src/i18n/message_collections.ts:57

___

### values

▸ **values**(): `IterableIterator`<[`Message`](Message.md)\>

#### Returns

`IterableIterator`<[`Message`](Message.md)\>

#### Defined in

src/i18n/message_collections.ts:89
