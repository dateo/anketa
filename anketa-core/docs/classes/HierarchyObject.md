[anketa-core](../README.md) / [Exports](../modules.md) / HierarchyObject

# Class: HierarchyObject<T\>

## Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends [`Hierarchical`](../interfaces/Hierarchical.md) |

## Hierarchy

- [`PathSegment`](PathSegment.md)

  ↳ **`HierarchyObject`**

  ↳↳ [`Item`](Item.md)

## Implements

- [`Hierarchical`](../interfaces/Hierarchical.md)

## Table of contents

### Constructors

- [constructor](HierarchyObject.md#constructor)

### Properties

- [\_id](HierarchyObject.md#_id)
- [children](HierarchyObject.md#children)
- [isHierarchyObject](HierarchyObject.md#ishierarchyobject)
- [parent](HierarchyObject.md#parent)

### Accessors

- [id](HierarchyObject.md#id)
- [path](HierarchyObject.md#path)

### Methods

- [addChild](HierarchyObject.md#addchild)
- [containsChild](HierarchyObject.md#containschild)
- [inPath](HierarchyObject.md#inpath)
- [read](HierarchyObject.md#read)
- [removeChild](HierarchyObject.md#removechild)
- [save](HierarchyObject.md#save)

## Constructors

### constructor

• **new HierarchyObject**<`T`\>(`id`)

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends [`Hierarchical`](../interfaces/Hierarchical.md) |

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |

#### Overrides

[PathSegment](PathSegment.md).[constructor](PathSegment.md#constructor)

#### Defined in

src/base/hierachical.ts:21

## Properties

### \_id

• **\_id**: `string`

#### Inherited from

[PathSegment](PathSegment.md).[_id](PathSegment.md#_id)

#### Defined in

src/base/identifiable.ts:14

___

### children

• **children**: [`HierarchyObjectCollection`](HierarchyObjectCollection.md)<`T`\>

#### Implementation of

[Hierarchical](../interfaces/Hierarchical.md).[children](../interfaces/Hierarchical.md#children)

#### Defined in

src/base/hierachical.ts:18

___

### isHierarchyObject

• `Readonly` **isHierarchyObject**: `boolean` = `true`

#### Defined in

src/base/hierachical.ts:19

___

### parent

• **parent**: `undefined` \| `T`

#### Implementation of

[Hierarchical](../interfaces/Hierarchical.md).[parent](../interfaces/Hierarchical.md#parent)

#### Defined in

src/base/hierachical.ts:17

## Accessors

### id

• `get` **id**(): `string`

#### Returns

`string`

#### Implementation of

[Hierarchical](../interfaces/Hierarchical.md).[id](../interfaces/Hierarchical.md#id)

#### Inherited from

PathSegment.id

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

[Hierarchical](../interfaces/Hierarchical.md).[id](../interfaces/Hierarchical.md#id)

#### Inherited from

PathSegment.id

#### Defined in

src/base/identifiable.ts:39

___

### path

• `get` **path**(): `string`

#### Returns

`string`

#### Implementation of

[Hierarchical](../interfaces/Hierarchical.md).[path](../interfaces/Hierarchical.md#path)

#### Defined in

src/base/hierachical.ts:103

## Methods

### addChild

▸ **addChild**(`item`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `item` | `T` |

#### Returns

`void`

#### Defined in

src/base/hierachical.ts:52

___

### containsChild

▸ **containsChild**(`child`): `boolean`

#### Parameters

| Name | Type |
| :------ | :------ |
| `child` | `string` \| `T` |

#### Returns

`boolean`

#### Defined in

src/base/hierachical.ts:60

___

### inPath

▸ **inPath**(`path`): `boolean`

#### Parameters

| Name | Type |
| :------ | :------ |
| `path` | `string` |

#### Returns

`boolean`

#### Implementation of

Hierarchical.inPath

#### Defined in

src/base/hierachical.ts:70

___

### read

▸ **read**(`o`): [`HierarchyObject`](HierarchyObject.md)<`T`\>

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`HierarchyObject`](HierarchyObject.md)<`T`\>

#### Implementation of

Hierarchical.read

#### Overrides

[PathSegment](PathSegment.md).[read](PathSegment.md#read)

#### Defined in

src/base/hierachical.ts:26

___

### removeChild

▸ **removeChild**(`child`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `child` | `string` \| `T` |

#### Returns

`void`

#### Defined in

src/base/hierachical.ts:74

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Implementation of

Hierarchical.save

#### Overrides

[PathSegment](PathSegment.md).[save](PathSegment.md#save)

#### Defined in

src/base/hierachical.ts:42
