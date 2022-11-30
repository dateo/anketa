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
- [\_message](Text.md#_message)

### Accessors

- [id](Text.md#id)
- [message](Text.md#message)

### Methods

- [render](Text.md#render)
- [toString](Text.md#tostring)

## Constructors

### constructor

• **new Text**(`id`, `message`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |
| `message` | `string` |

#### Overrides

[Identifiable](Identifiable.md).[constructor](Identifiable.md#constructor)

#### Defined in

src/i18n/message.ts:8

## Properties

### \_id

• **\_id**: `string`

#### Inherited from

[Identifiable](Identifiable.md).[_id](Identifiable.md#_id)

#### Defined in

src/identifiable.ts:7

___

### \_message

• **\_message**: `string`

#### Defined in

src/i18n/message.ts:6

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

### message

• `get` **message**(): `string`

#### Returns

`string`

#### Defined in

src/i18n/message.ts:20

• `set` **message**(`message`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `message` | `string` |

#### Returns

`void`

#### Defined in

src/i18n/message.ts:13

## Methods

### render

▸ **render**(`context?`): `string`

#### Parameters

| Name | Type |
| :------ | :------ |
| `context?` | `any` |

#### Returns

`string`

#### Defined in

src/i18n/message.ts:28

___

### toString

▸ **toString**(): `string`

#### Returns

`string`

#### Defined in

src/i18n/message.ts:24
