[anketa-core](../README.md) / [Exports](../modules.md) / Hierarchical

# Interface: Hierarchical

## Hierarchy

- [`Identifiable`](Identifiable.md)

- [`Serializable`](Serializable.md)

  ↳ **`Hierarchical`**

## Implemented by

- [`HierarchyObject`](../classes/HierarchyObject.md)

## Table of contents

### Properties

- [children](Hierarchical.md#children)
- [id](Hierarchical.md#id)
- [inPath](Hierarchical.md#inpath)
- [parent](Hierarchical.md#parent)
- [path](Hierarchical.md#path)
- [read](Hierarchical.md#read)
- [save](Hierarchical.md#save)

## Properties

### children

• **children**: [`HierarchyObjectCollection`](../classes/HierarchyObjectCollection.md)<[`Hierarchical`](Hierarchical.md)\>

#### Defined in

src/base/hierachical.ts:8

___

### id

• **id**: `string`

#### Inherited from

[Identifiable](Identifiable.md).[id](Identifiable.md#id)

#### Defined in

src/base/identifiable.ts:7

___

### inPath

• **inPath**: (`path`: `string`) => `boolean`

#### Type declaration

▸ (`path`): `boolean`

##### Parameters

| Name | Type |
| :------ | :------ |
| `path` | `string` |

##### Returns

`boolean`

#### Defined in

src/base/hierachical.ts:9

___

### parent

• **parent**: `undefined` \| [`Hierarchical`](Hierarchical.md)

#### Defined in

src/base/hierachical.ts:7

___

### path

• **path**: `string`

#### Defined in

src/base/hierachical.ts:6

___

### read

• **read**: (`o`: `any`) => `any`

#### Type declaration

▸ (`o`): `any`

##### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

##### Returns

`any`

#### Inherited from

[Serializable](Serializable.md).[read](Serializable.md#read)

#### Defined in

src/base/serializable.ts:2

___

### save

• **save**: () => `any`

#### Type declaration

▸ (): `any`

##### Returns

`any`

#### Inherited from

[Serializable](Serializable.md).[save](Serializable.md#save)

#### Defined in

src/base/serializable.ts:3
