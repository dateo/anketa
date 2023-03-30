[anketa-core](../README.md) / [Exports](../modules.md) / ComplexValue

# Class: ComplexValue

## Hierarchy

- **`ComplexValue`**

  ↳ [`User`](User.md)

  ↳ [`Link`](Link.md)

## Implements

- [`Serializable`](../interfaces/Serializable.md)

## Table of contents

### Constructors

- [constructor](ComplexValue.md#constructor)

### Properties

- [\_type](ComplexValue.md#_type)

### Methods

- [apply](ComplexValue.md#apply)
- [getForm](ComplexValue.md#getform)
- [read](ComplexValue.md#read)
- [save](ComplexValue.md#save)
- [toString](ComplexValue.md#tostring)

## Constructors

### constructor

• **new ComplexValue**(`type`, `init?`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `type` | `string` |
| `init?` | `any` |

#### Defined in

src/base/complex/complex_value.ts:8

## Properties

### \_type

• **\_type**: `string`

#### Defined in

src/base/complex/complex_value.ts:6

## Methods

### apply

▸ **apply**(`init?`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `init?` | `any` |

#### Returns

`void`

#### Defined in

src/base/complex/complex_value.ts:13

___

### getForm

▸ **getForm**(): [`Catalog`](Catalog.md)

#### Returns

[`Catalog`](Catalog.md)

#### Defined in

src/base/complex/complex_value.ts:24

___

### read

▸ **read**(`o`): [`ComplexValue`](ComplexValue.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`ComplexValue`](ComplexValue.md)

#### Implementation of

Serializable.read

#### Defined in

src/base/complex/complex_value.ts:33

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Implementation of

Serializable.save

#### Defined in

src/base/complex/complex_value.ts:37

___

### toString

▸ **toString**(): `string`

#### Returns

`string`

#### Defined in

src/base/complex/complex_value.ts:29
