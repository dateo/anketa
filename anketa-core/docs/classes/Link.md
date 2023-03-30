[anketa-core](../README.md) / [Exports](../modules.md) / Link

# Class: Link

## Hierarchy

- [`ComplexValue`](ComplexValue.md)

  ↳ **`Link`**

## Table of contents

### Constructors

- [constructor](Link.md#constructor)

### Properties

- [\_type](Link.md#_type)
- [author](Link.md#author)
- [created](Link.md#created)
- [description](Link.md#description)
- [modified](Link.md#modified)
- [url](Link.md#url)

### Methods

- [apply](Link.md#apply)
- [getForm](Link.md#getform)
- [read](Link.md#read)
- [save](Link.md#save)
- [toString](Link.md#tostring)
- [getForm](Link.md#getform-1)

## Constructors

### constructor

• **new Link**(`init?`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `init?` | `any` |

#### Overrides

[ComplexValue](ComplexValue.md).[constructor](ComplexValue.md#constructor)

#### Defined in

src/base/complex/link.ts:14

## Properties

### \_type

• **\_type**: `string`

#### Inherited from

[ComplexValue](ComplexValue.md).[_type](ComplexValue.md#_type)

#### Defined in

src/base/complex/complex_value.ts:6

___

### author

• `Optional` **author**: `string`

#### Defined in

src/base/complex/link.ts:10

___

### created

• `Optional` **created**: `Date`

#### Defined in

src/base/complex/link.ts:11

___

### description

• `Optional` **description**: `string`

#### Defined in

src/base/complex/link.ts:9

___

### modified

• `Optional` **modified**: `Date`

#### Defined in

src/base/complex/link.ts:12

___

### url

• **url**: `string`

#### Defined in

src/base/complex/link.ts:8

## Methods

### apply

▸ **apply**(`init?`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `init?` | `any` |

#### Returns

`void`

#### Inherited from

[ComplexValue](ComplexValue.md).[apply](ComplexValue.md#apply)

#### Defined in

src/base/complex/complex_value.ts:13

___

### getForm

▸ **getForm**(): [`Catalog`](Catalog.md)

#### Returns

[`Catalog`](Catalog.md)

#### Inherited from

[ComplexValue](ComplexValue.md).[getForm](ComplexValue.md#getform)

#### Defined in

src/base/complex/complex_value.ts:24

___

### read

▸ **read**(`o`): [`Link`](Link.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`Link`](Link.md)

#### Inherited from

[ComplexValue](ComplexValue.md).[read](ComplexValue.md#read)

#### Defined in

src/base/complex/complex_value.ts:33

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Inherited from

[ComplexValue](ComplexValue.md).[save](ComplexValue.md#save)

#### Defined in

src/base/complex/complex_value.ts:37

___

### toString

▸ **toString**(): `string`

#### Returns

`string`

#### Inherited from

[ComplexValue](ComplexValue.md).[toString](ComplexValue.md#tostring)

#### Defined in

src/base/complex/complex_value.ts:29

___

### getForm

▸ `Static` **getForm**(): [`Catalog`](Catalog.md)

#### Returns

[`Catalog`](Catalog.md)

#### Defined in

src/base/complex/link.ts:18
