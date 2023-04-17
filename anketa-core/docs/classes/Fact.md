[anketa-core](../README.md) / [Exports](../modules.md) / Fact

# Class: Fact<T\>

## Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends [`EvaluatorValue`](../modules.md#evaluatorvalue) |

## Implements

- [`Serializable`](../interfaces/Serializable.md)

## Table of contents

### Constructors

- [constructor](Fact.md#constructor)

### Properties

- [raw](Fact.md#raw)
- [timestamp](Fact.md#timestamp)

### Methods

- [getDateValue](Fact.md#getdatevalue)
- [getFloatValue](Fact.md#getfloatvalue)
- [getIntValue](Fact.md#getintvalue)
- [getMomentValue](Fact.md#getmomentvalue)
- [getStrValue](Fact.md#getstrvalue)
- [read](Fact.md#read)
- [render](Fact.md#render)
- [save](Fact.md#save)
- [setValue](Fact.md#setvalue)
- [toString](Fact.md#tostring)

## Constructors

### constructor

• **new Fact**<`T`\>(`val?`)

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends [`EvaluatorValue`](../modules.md#evaluatorvalue) |

#### Parameters

| Name | Type |
| :------ | :------ |
| `val?` | `T` |

#### Defined in

src/base/fact.ts:12

## Properties

### raw

• **raw**: [`FactValue`](../modules.md#factvalue)

#### Defined in

src/base/fact.ts:9

___

### timestamp

• **timestamp**: `number`

#### Defined in

src/base/fact.ts:10

## Methods

### getDateValue

▸ **getDateValue**(`i18nContext`): `Date`

#### Parameters

| Name | Type |
| :------ | :------ |
| `i18nContext` | [`I18nContext`](I18nContext.md) |

#### Returns

`Date`

#### Defined in

src/base/fact.ts:94

___

### getFloatValue

▸ **getFloatValue**(`i18nContext`): `number`

#### Parameters

| Name | Type |
| :------ | :------ |
| `i18nContext` | [`I18nContext`](I18nContext.md) |

#### Returns

`number`

#### Defined in

src/base/fact.ts:105

___

### getIntValue

▸ **getIntValue**(`i18nContext`): `number`

#### Parameters

| Name | Type |
| :------ | :------ |
| `i18nContext` | [`I18nContext`](I18nContext.md) |

#### Returns

`number`

#### Defined in

src/base/fact.ts:109

___

### getMomentValue

▸ **getMomentValue**(`i18nContext`): `Moment`

#### Parameters

| Name | Type |
| :------ | :------ |
| `i18nContext` | [`I18nContext`](I18nContext.md) |

#### Returns

`Moment`

#### Defined in

src/base/fact.ts:98

___

### getStrValue

▸ **getStrValue**(`i18nContext`): `string`

#### Parameters

| Name | Type |
| :------ | :------ |
| `i18nContext` | [`I18nContext`](I18nContext.md) |

#### Returns

`string`

#### Defined in

src/base/fact.ts:113

___

### read

▸ **read**(`o`): [`Fact`](Fact.md)<`T`\>

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |

#### Returns

[`Fact`](Fact.md)<`T`\>

#### Implementation of

Serializable.read

#### Defined in

src/base/fact.ts:28

___

### render

▸ **render**(`ctx`): `string`

#### Parameters

| Name | Type |
| :------ | :------ |
| `ctx` | [`I18nContext`](I18nContext.md) |

#### Returns

`string`

#### Defined in

src/base/fact.ts:117

___

### save

▸ **save**(): `any`

#### Returns

`any`

#### Implementation of

Serializable.save

#### Defined in

src/base/fact.ts:54

___

### setValue

▸ **setValue**(`val?`, `i18nContext?`, `timestamp?`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `val?` | `string` \| `T` |
| `i18nContext?` | [`I18nContext`](I18nContext.md) |
| `timestamp?` | `number` |

#### Returns

`void`

#### Defined in

src/base/fact.ts:21

___

### toString

▸ **toString**(): `string`

#### Returns

`string`

#### Defined in

src/base/fact.ts:68
