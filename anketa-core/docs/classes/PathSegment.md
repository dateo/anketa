[anketa-core](../README.md) / [Exports](../modules.md) / PathSegment

# Class: PathSegment

## Hierarchy

- **`PathSegment`**

  ↳ [`HierarchyObject`](HierarchyObject.md)

## Implements

- [`Identifiable`](../interfaces/Identifiable.md)
- [`Serializable`](../interfaces/Serializable.md)

## Table of contents

### Constructors

- [constructor](PathSegment.md#constructor)

### Properties

- [\_id](PathSegment.md#_id)

### Accessors

- [id](PathSegment.md#id)

### Methods

- [read](PathSegment.md#read)
- [save](PathSegment.md#save)

## Constructors

### constructor

• **new PathSegment**(`id`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |

#### Defined in

src/base/identifiable.ts:16

## Properties

### \_id

• **\_id**: `string`

#### Defined in

src/base/identifiable.ts:14

## Accessors

### id

• `get` **id**(): `string`

#### Returns

`string`

#### Implementation of

[Identifiable](../interfaces/Identifiable.md).[id](../interfaces/Identifiable.md#id)

#### Defined in

src/base/identifiable.ts:35

• `set` **id**(`id`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |

#### Returns

`void`

#### Implementation of

[Identifiable](../interfaces/Identifiable.md).[id](../interfaces/Identifiable.md#id)

#### Defined in

src/base/identifiable.ts:39

## Methods

### read

▸ **read**(`o`): [`PathSegment`](PathSegment.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`PathSegment`](PathSegment.md)

#### Implementation of

Serializable.read

#### Defined in

src/base/identifiable.ts:20

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Implementation of

Serializable.save

#### Defined in

src/base/identifiable.ts:29
