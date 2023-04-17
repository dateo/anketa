[anketa-core](../README.md) / [Exports](../modules.md) / ComplexFactory

# Class: ComplexFactory

## Table of contents

### Constructors

- [constructor](ComplexFactory.md#constructor)

### Properties

- [instanceid](ComplexFactory.md#instanceid)
- [registeredClasses](ComplexFactory.md#registeredclasses)

### Methods

- [getForm](ComplexFactory.md#getform)
- [isClassRegistered](ComplexFactory.md#isclassregistered)
- [new](ComplexFactory.md#new)
- [registerClass](ComplexFactory.md#registerclass)

## Constructors

### constructor

• **new ComplexFactory**()

## Properties

### instanceid

▪ `Static` `Private` `Readonly` **instanceid**: `number`

#### Defined in

src/base/complex/complex_factory.ts:16

___

### registeredClasses

▪ `Static` `Private` `Readonly` **registeredClasses**: `Map`<`string`, `ComplexTypeRegistrationInfo`\>

#### Defined in

src/base/complex/complex_factory.ts:15

## Methods

### getForm

▸ `Static` **getForm**(`name`): [`Catalog`](Catalog.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `name` | `string` |

#### Returns

[`Catalog`](Catalog.md)

#### Defined in

src/base/complex/complex_factory.ts:28

___

### isClassRegistered

▸ `Static` **isClassRegistered**(`name`): `boolean`

#### Parameters

| Name | Type |
| :------ | :------ |
| `name` | `string` |

#### Returns

`boolean`

#### Defined in

src/base/complex/complex_factory.ts:23

___

### new

▸ `Static` **new**<`T`\>(`name`, `init?`): `T`

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends [`ComplexValue`](ComplexValue.md)<`T`\> |

#### Parameters

| Name | Type |
| :------ | :------ |
| `name` | `string` |
| `init?` | `any` |

#### Returns

`T`

#### Defined in

src/base/complex/complex_factory.ts:36

___

### registerClass

▸ `Static` **registerClass**(`info`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `info` | `ComplexTypeRegistrationInfo` |

#### Returns

`void`

#### Defined in

src/base/complex/complex_factory.ts:18
