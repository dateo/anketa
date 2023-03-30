[anketa-core](../README.md) / [Exports](../modules.md) / Translation

# Class: Translation

## Implements

- [`Serializable`](../interfaces/Serializable.md)

## Table of contents

### Constructors

- [constructor](Translation.md#constructor)

### Properties

- [language](Translation.md#language)
- [message](Translation.md#message)

### Methods

- [read](Translation.md#read)
- [save](Translation.md#save)
- [toString](Translation.md#tostring)

## Constructors

### constructor

• **new Translation**(`language`, `message`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `language` | `string` |
| `message` | `string` |

#### Defined in

src/i18n/message.ts:11

## Properties

### language

• **language**: `string`

#### Defined in

src/i18n/message.ts:8

___

### message

• **message**: `string`

#### Defined in

src/i18n/message.ts:9

## Methods

### read

▸ **read**(`o`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

`void`

#### Implementation of

Serializable.read

#### Defined in

src/i18n/message.ts:16

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Implementation of

Serializable.save

#### Defined in

src/i18n/message.ts:26

___

### toString

▸ **toString**(): `string`

#### Returns

`string`

#### Defined in

src/i18n/message.ts:32
