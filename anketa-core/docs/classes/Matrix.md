[anketa-core](../README.md) / [Exports](../modules.md) / Matrix

# Class: Matrix

## Hierarchy

- [`Group`](Group.md)

  ↳ **`Matrix`**

## Table of contents

### Constructors

- [constructor](Matrix.md#constructor)

### Properties

- [\_id](Matrix.md#_id)
- [\_type](Matrix.md#_type)
- [attributes](Matrix.md#attributes)
- [children](Matrix.md#children)
- [description](Matrix.md#description)
- [help](Matrix.md#help)
- [isHierarchyObject](Matrix.md#ishierarchyobject)
- [parent](Matrix.md#parent)
- [visible](Matrix.md#visible)
- [visibleEvaluator](Matrix.md#visibleevaluator)

### Accessors

- [id](Matrix.md#id)
- [path](Matrix.md#path)
- [title](Matrix.md#title)
- [type](Matrix.md#type)

### Methods

- [addChild](Matrix.md#addchild)
- [containsChild](Matrix.md#containschild)
- [inPath](Matrix.md#inpath)
- [item](Matrix.md#item)
- [read](Matrix.md#read)
- [removeChild](Matrix.md#removechild)
- [save](Matrix.md#save)

## Constructors

### constructor

• **new Matrix**(`id`, `title`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |
| `title` | [`TextMessage`](../modules.md#textmessage) |

#### Overrides

[Group](Group.md).[constructor](Group.md#constructor)

#### Defined in

src/group.ts:131

## Properties

### \_id

• **\_id**: `string`

#### Inherited from

[Group](Group.md).[_id](Group.md#_id)

#### Defined in

src/base/identifiable.ts:14

___

### \_type

• **\_type**: [`ItemType`](../enums/ItemType.md)

#### Inherited from

[Group](Group.md).[_type](Group.md#_type)

#### Defined in

src/item.ts:9

___

### attributes

• `Readonly` **attributes**: `Map`<`string`, `any`\>

#### Inherited from

[Group](Group.md).[attributes](Group.md#attributes)

#### Defined in

src/item.ts:11

___

### children

• **children**: [`HierarchyObjectCollection`](HierarchyObjectCollection.md)<[`Item`](Item.md)\>

#### Inherited from

[Group](Group.md).[children](Group.md#children)

#### Defined in

src/base/hierachical.ts:18

___

### description

• `Optional` **description**: [`TextMessage`](../modules.md#textmessage)

longer description additonally to the title

#### Inherited from

[Group](Group.md).[description](Group.md#description)

#### Defined in

src/group.ts:10

___

### help

• `Optional` **help**: [`TextMessage`](../modules.md#textmessage)

#### Inherited from

[Group](Group.md).[help](Group.md#help)

#### Defined in

src/group.ts:11

___

### isHierarchyObject

• `Readonly` **isHierarchyObject**: `boolean` = `true`

#### Inherited from

[Group](Group.md).[isHierarchyObject](Group.md#ishierarchyobject)

#### Defined in

src/base/hierachical.ts:19

___

### parent

• **parent**: `undefined` \| [`Item`](Item.md)

#### Inherited from

[Group](Group.md).[parent](Group.md#parent)

#### Defined in

src/base/hierachical.ts:17

___

### visible

• **visible**: `boolean` = `true`

#### Inherited from

[Group](Group.md).[visible](Group.md#visible)

#### Defined in

src/group.ts:14

___

### visibleEvaluator

• `Optional` **visibleEvaluator**: [`Evaluator`](Evaluator.md)<`boolean`\>

#### Inherited from

[Group](Group.md).[visibleEvaluator](Group.md#visibleevaluator)

#### Defined in

src/group.ts:13

## Accessors

### id

• `get` **id**(): `string`

#### Returns

`string`

#### Inherited from

Group.id

#### Defined in

src/base/identifiable.ts:35

• `set` **id**(`id`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |

#### Returns

`void`

#### Inherited from

Group.id

#### Defined in

src/base/identifiable.ts:39

___

### path

• `get` **path**(): `string`

#### Returns

`string`

#### Inherited from

Group.path

#### Defined in

src/base/hierachical.ts:103

___

### title

• `get` **title**(): [`TextMessage`](../modules.md#textmessage)

#### Returns

[`TextMessage`](../modules.md#textmessage)

#### Inherited from

Group.title

#### Defined in

src/item.ts:37

• `set` **title**(`title`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `title` | [`TextMessage`](../modules.md#textmessage) |

#### Returns

`void`

#### Inherited from

Group.title

#### Defined in

src/item.ts:48

___

### type

• `get` **type**(): [`ItemType`](../enums/ItemType.md)

#### Returns

[`ItemType`](../enums/ItemType.md)

#### Inherited from

Group.type

#### Defined in

src/item.ts:92

## Methods

### addChild

▸ **addChild**(`item`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `item` | [`Item`](Item.md) |

#### Returns

`void`

#### Overrides

[Group](Group.md).[addChild](Group.md#addchild)

#### Defined in

src/group.ts:135

___

### containsChild

▸ **containsChild**(`child`): `boolean`

#### Parameters

| Name | Type |
| :------ | :------ |
| `child` | `string` \| [`Item`](Item.md) |

#### Returns

`boolean`

#### Inherited from

[Group](Group.md).[containsChild](Group.md#containschild)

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

#### Inherited from

[Group](Group.md).[inPath](Group.md#inpath)

#### Defined in

src/base/hierachical.ts:70

___

### item

▸ **item**<`T`\>(`key`): `undefined` \| `T`

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends [`Item`](Item.md)<`T`\> |

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |

#### Returns

`undefined` \| `T`

#### Inherited from

[Group](Group.md).[item](Group.md#item)

#### Defined in

src/item.ts:24

___

### read

▸ **read**(`o`): [`Matrix`](Matrix.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`Matrix`](Matrix.md)

#### Inherited from

[Group](Group.md).[read](Group.md#read)

#### Defined in

src/group.ts:20

___

### removeChild

▸ **removeChild**(`child`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `child` | `string` \| [`Item`](Item.md) |

#### Returns

`void`

#### Inherited from

[Group](Group.md).[removeChild](Group.md#removechild)

#### Defined in

src/base/hierachical.ts:74

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Inherited from

[Group](Group.md).[save](Group.md#save)

#### Defined in

src/group.ts:38
