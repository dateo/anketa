[anketa-core](../README.md) / [Exports](../modules.md) / Evaluator

# Class: Evaluator<T\>

## Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends [`EvaluatorValue`](../modules.md#evaluatorvalue) |

## Implements

- [`Serializable`](../interfaces/Serializable.md)

## Table of contents

### Constructors

- [constructor](Evaluator.md#constructor)

### Properties

- [\_formula](Evaluator.md#_formula)
- [\_previousResult](Evaluator.md#_previousresult)
- [\_result](Evaluator.md#_result)
- [dependencies](Evaluator.md#dependencies)
- [getter](Evaluator.md#getter)
- [isEvaluator](Evaluator.md#isevaluator)
- [script](Evaluator.md#script)
- [setter](Evaluator.md#setter)

### Accessors

- [formula](Evaluator.md#formula)

### Methods

- [asEvaluatorValue](Evaluator.md#asevaluatorvalue)
- [isEvaluatorValue](Evaluator.md#isevaluatorvalue)
- [parseScript](Evaluator.md#parsescript)
- [read](Evaluator.md#read)
- [save](Evaluator.md#save)
- [toString](Evaluator.md#tostring)

## Constructors

### constructor

• **new Evaluator**<`T`\>(`formula`, `getter`, `setter`)

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends [`EvaluatorValue`](../modules.md#evaluatorvalue) |

#### Parameters

| Name | Type |
| :------ | :------ |
| `formula` | `string` |
| `getter` | `getter`<`T`\> |
| `setter` | `setter` |

#### Defined in

src/base/evaluator.ts:29

## Properties

### \_formula

• `Private` **\_formula**: `string`

#### Defined in

src/base/evaluator.ts:20

___

### \_previousResult

• `Optional` **\_previousResult**: `T`

#### Defined in

src/base/evaluator.ts:24

___

### \_result

• **\_result**: [`EvaluatorValue`](../modules.md#evaluatorvalue)

#### Defined in

src/base/evaluator.ts:23

___

### dependencies

• **dependencies**: `string`[]

#### Defined in

src/base/evaluator.ts:21

___

### getter

• `Readonly` **getter**: `getter`<`T`\>

#### Defined in

src/base/evaluator.ts:26

___

### isEvaluator

• `Readonly` **isEvaluator**: `boolean` = `true`

#### Defined in

src/base/evaluator.ts:22

___

### script

• **script**: `Expression` \| `VMScript`

#### Defined in

src/base/evaluator.ts:25

___

### setter

• `Readonly` **setter**: `setter`

#### Defined in

src/base/evaluator.ts:27

## Accessors

### formula

• `get` **formula**(): `string`

#### Returns

`string`

#### Defined in

src/base/evaluator.ts:114

• `set` **formula**(`formula`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `formula` | `string` |

#### Returns

`void`

#### Defined in

src/base/evaluator.ts:104

## Methods

### asEvaluatorValue

▸ **asEvaluatorValue**(`val`): [`EvaluatorValue`](../modules.md#evaluatorvalue)

#### Parameters

| Name | Type |
| :------ | :------ |
| `val` | `any` |

#### Returns

[`EvaluatorValue`](../modules.md#evaluatorvalue)

#### Defined in

src/base/evaluator.ts:49

___

### isEvaluatorValue

▸ **isEvaluatorValue**(`val`): `boolean`

#### Parameters

| Name | Type |
| :------ | :------ |
| `val` | `any` |

#### Returns

`boolean`

#### Defined in

src/base/evaluator.ts:39

___

### parseScript

▸ `Private` **parseScript**(`formula`): `Program`

#### Parameters

| Name | Type |
| :------ | :------ |
| `formula` | `string` |

#### Returns

`Program`

#### Defined in

src/base/evaluator.ts:59

___

### read

▸ **read**(`o`): [`Evaluator`](Evaluator.md)<`T`\>

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`Evaluator`](Evaluator.md)<`T`\>

#### Implementation of

Serializable.read

#### Defined in

src/base/evaluator.ts:118

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Implementation of

Serializable.save

#### Defined in

src/base/evaluator.ts:128

___

### toString

▸ **toString**(): `string`

#### Returns

`string`

#### Defined in

src/base/evaluator.ts:132
