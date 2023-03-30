[anketa-core](../README.md) / [Exports](../modules.md) / User

# Class: User

## Hierarchy

- [`ComplexValue`](ComplexValue.md)

  ↳ **`User`**

## Table of contents

### Constructors

- [constructor](User.md#constructor)

### Properties

- [\_type](User.md#_type)
- [firstname](User.md#firstname)
- [lastname](User.md#lastname)
- [userid](User.md#userid)

### Accessors

- [fullname](User.md#fullname)

### Methods

- [apply](User.md#apply)
- [getForm](User.md#getform)
- [read](User.md#read)
- [save](User.md#save)
- [toString](User.md#tostring)
- [getForm](User.md#getform-1)

## Constructors

### constructor

• **new User**(`init?`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `init?` | `any` |

#### Overrides

[ComplexValue](ComplexValue.md).[constructor](ComplexValue.md#constructor)

#### Defined in

src/base/complex/user.ts:11

## Properties

### \_type

• **\_type**: `string`

#### Inherited from

[ComplexValue](ComplexValue.md).[_type](ComplexValue.md#_type)

#### Defined in

src/base/complex/complex_value.ts:6

___

### firstname

• `Optional` **firstname**: `string`

#### Defined in

src/base/complex/user.ts:8

___

### lastname

• `Optional` **lastname**: `string`

#### Defined in

src/base/complex/user.ts:9

___

### userid

• **userid**: `string`

#### Defined in

src/base/complex/user.ts:7

## Accessors

### fullname

• `get` **fullname**(): `string`

#### Returns

`string`

#### Defined in

src/base/complex/user.ts:20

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

▸ **read**(`o`): [`User`](User.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`User`](User.md)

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

src/base/complex/user.ts:15
