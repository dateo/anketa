[anketa-core](../README.md) / [Exports](../modules.md) / Group

# Class: Group

## Hierarchy

- [`Item`](Item.md)

  ↳ **`Group`**

  ↳↳ [`Page`](Page.md)

  ↳↳ [`Row`](Row.md)

  ↳↳ [`Matrix`](Matrix.md)

  ↳↳ [`Section`](Section.md)

## Table of contents

### Constructors

- [constructor](Group.md#constructor)

### Properties

- [\_id](Group.md#_id)
- [\_type](Group.md#_type)
- [attributes](Group.md#attributes)
- [children](Group.md#children)
- [description](Group.md#description)
- [help](Group.md#help)
- [isHierarchyObject](Group.md#ishierarchyobject)
- [parent](Group.md#parent)
- [visible](Group.md#visible)
- [visibleEvaluator](Group.md#visibleevaluator)

### Accessors

- [id](Group.md#id)
- [path](Group.md#path)
- [title](Group.md#title)
- [type](Group.md#type)

### Methods

- [addChild](Group.md#addchild)
- [containsChild](Group.md#containschild)
- [inPath](Group.md#inpath)
- [item](Group.md#item)
- [read](Group.md#read)
- [removeChild](Group.md#removechild)
- [save](Group.md#save)

## Constructors

### constructor

• **new Group**(`id`, `title`, `type?`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `id` | `string` |
| `title` | [`TextMessage`](../modules.md#textmessage) |
| `type?` | [`ItemType`](../enums/ItemType.md) |

#### Overrides

[Item](Item.md).[constructor](Item.md#constructor)

#### Defined in

src/group.ts:16

## Properties

### \_id

• **\_id**: `string`

#### Inherited from

[Item](Item.md).[_id](Item.md#_id)

#### Defined in

src/base/identifiable.ts:14

___

### \_type

• **\_type**: [`ItemType`](../enums/ItemType.md)

#### Inherited from

[Item](Item.md).[_type](Item.md#_type)

#### Defined in

src/item.ts:9

___

### attributes

• `Readonly` **attributes**: `Map`<`string`, `any`\>

#### Inherited from

[Item](Item.md).[attributes](Item.md#attributes)

#### Defined in

src/item.ts:11

___

### children

• **children**: [`HierarchyObjectCollection`](HierarchyObjectCollection.md)<[`Item`](Item.md)\>

#### Inherited from

[Item](Item.md).[children](Item.md#children)

#### Defined in

src/base/hierachical.ts:18

___

### description

• `Optional` **description**: [`TextMessage`](../modules.md#textmessage)

longer description additonally to the title

#### Defined in

src/group.ts:10

___

### help

• `Optional` **help**: [`TextMessage`](../modules.md#textmessage)

#### Defined in

src/group.ts:11

___

### isHierarchyObject

• `Readonly` **isHierarchyObject**: `boolean` = `true`

#### Inherited from

[Item](Item.md).[isHierarchyObject](Item.md#ishierarchyobject)

#### Defined in

src/base/hierachical.ts:19

___

### parent

• **parent**: `undefined` \| [`Item`](Item.md)

#### Inherited from

[Item](Item.md).[parent](Item.md#parent)

#### Defined in

src/base/hierachical.ts:17

___

### visible

• **visible**: `boolean` = `true`

#### Defined in

src/group.ts:14

___

### visibleEvaluator

• `Optional` **visibleEvaluator**: [`Evaluator`](Evaluator.md)<`boolean`\>

#### Defined in

src/group.ts:13

## Accessors

### id

• `get` **id**(): `string`

#### Returns

`string`

#### Inherited from

Item.id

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

Item.id

#### Defined in

src/base/identifiable.ts:39

___

### path

• `get` **path**(): `string`

#### Returns

`string`

#### Inherited from

Item.path

#### Defined in

src/base/hierachical.ts:103

___

### title

• `get` **title**(): [`TextMessage`](../modules.md#textmessage)

#### Returns

[`TextMessage`](../modules.md#textmessage)

#### Inherited from

Item.title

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

Item.title

#### Defined in

src/item.ts:48

___

### type

• `get` **type**(): [`ItemType`](../enums/ItemType.md)

#### Returns

[`ItemType`](../enums/ItemType.md)

#### Inherited from

Item.type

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

#### Inherited from

[Item](Item.md).[addChild](Item.md#addchild)

#### Defined in

src/base/hierachical.ts:52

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

[Item](Item.md).[containsChild](Item.md#containschild)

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

[Item](Item.md).[inPath](Item.md#inpath)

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

[Item](Item.md).[item](Item.md#item)

#### Defined in

src/item.ts:24

___

### read

▸ **read**(`o`): [`Group`](Group.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`Group`](Group.md)

#### Overrides

[Item](Item.md).[read](Item.md#read)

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

[Item](Item.md).[removeChild](Item.md#removechild)

#### Defined in

src/base/hierachical.ts:74

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Overrides

[Item](Item.md).[save](Item.md#save)

#### Defined in

src/group.ts:38
