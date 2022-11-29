[anketa-core](../README.md) / [Exports](../modules.md) / Text

# Class: Text

## Hierarchy

- [`Identifiable`](Identifiable.md)

  ↳ **`Text`**

## Table of contents

### Constructors

- [constructor](Text.md#constructor)

### Properties

- [\_id](Text.md#_id)
- [\_text](Text.md#_text)

### Accessors

- [id](Text.md#id)
- [text](Text.md#text)

### Methods

- [toString](Text.md#tostring)

## Constructors

### constructor

• **new Text**(`id`, `text`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |
| `text` | `string` |

#### Overrides

[Identifiable](Identifiable.md).[constructor](Identifiable.md#constructor)

#### Defined in

src/i18n/message.ts:7

## Properties

### \_id

• **\_id**: `string`

#### Inherited from

[Identifiable](Identifiable.md).[_id](Identifiable.md#_id)

#### Defined in

src/identifiable.ts:7

___

### \_text

• **\_text**: `string`

#### Defined in

src/i18n/message.ts:5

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

### text

• `get` **text**(): `string`

#### Returns

`string`

#### Defined in

src/i18n/message.ts:19

• `set` **text**(`text`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `text` | `string` |

#### Returns

`void`

#### Defined in

src/i18n/message.ts:12

## Methods

### toString

▸ **toString**(): `string`

#### Returns

`string`

#### Defined in

src/i18n/message.ts:23
