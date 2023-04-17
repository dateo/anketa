[anketa-core](../README.md) / [Exports](../modules.md) / Message

# Class: Message

## Implements

- [`Identifiable`](../interfaces/Identifiable.md)
- [`Serializable`](../interfaces/Serializable.md)

## Table of contents

### Constructors

- [constructor](Message.md#constructor)

### Properties

- [id](Message.md#id)
- [translations](Message.md#translations)

### Methods

- [getTranslation](Message.md#gettranslation)
- [read](Message.md#read)
- [render](Message.md#render)
- [save](Message.md#save)
- [setTranslation](Message.md#settranslation)
- [toString](Message.md#tostring)
- [load](Message.md#load)

## Constructors

### constructor

• **new Message**(`id`, `message`, `language?`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |
| `message` | `string` |
| `language?` | `string` |

#### Defined in

src/i18n/message.ts:42

• **new Message**(`id`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |

#### Defined in

src/i18n/message.ts:43

• **new Message**(`id`, `translations`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |
| `translations` | [`Translations`](../modules.md#translations) |

#### Defined in

src/i18n/message.ts:44

## Properties

### id

• **id**: `string`

#### Implementation of

[Identifiable](../interfaces/Identifiable.md).[id](../interfaces/Identifiable.md#id)

#### Defined in

src/i18n/message.ts:41

___

### translations

• `Private` `Readonly` **translations**: `Map`<`string`, `string`\>

#### Defined in

src/i18n/message.ts:40

## Methods

### getTranslation

▸ **getTranslation**(`language?`, `strict?`): `string`

#### Parameters

| Name | Type |
| :------ | :------ |
| `language?` | `string` |
| `strict?` | `boolean` |

#### Returns

`string`

#### Defined in

src/i18n/message.ts:104

___

### read

▸ **read**(`o`): [`Message`](Message.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`Message`](Message.md)

#### Implementation of

Serializable.read

#### Defined in

src/i18n/message.ts:85

___

### render

▸ **render**(`context?`): `string`

#### Parameters

| Name | Type |
| :------ | :------ |
| `context?` | `any` |

#### Returns

`string`

#### Defined in

src/i18n/message.ts:141

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Implementation of

Serializable.save

#### Defined in

src/i18n/message.ts:92

___

### setTranslation

▸ **setTranslation**(`language`, `message`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `language` | `string` |
| `message` | `string` |

#### Returns

`void`

#### Defined in

src/i18n/message.ts:96

___

### toString

▸ **toString**(): `string`

#### Returns

`string`

#### Defined in

src/i18n/message.ts:137

___

### load

▸ `Static` **load**(`o`): [`Message`](Message.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`Message`](Message.md)

#### Defined in

src/i18n/message.ts:76
