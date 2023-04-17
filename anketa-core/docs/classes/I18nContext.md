[anketa-core](../README.md) / [Exports](../modules.md) / I18nContext

# Class: I18nContext

## Implements

- `Map`<`string`, [`Value`](../modules.md#value)\>

## Table of contents

### Constructors

- [constructor](I18nContext.md#constructor)

### Properties

- [[toStringTag]](I18nContext.md#[tostringtag])
- [\_locale](I18nContext.md#_locale)
- [dateFormat](I18nContext.md#dateformat)
- [listSeparator](I18nContext.md#listseparator)
- [numberFormat](I18nContext.md#numberformat)
- [numberFractionSeparator](I18nContext.md#numberfractionseparator)
- [numberFractionSeparatorRe](I18nContext.md#numberfractionseparatorre)
- [numberGroupSeparator](I18nContext.md#numbergroupseparator)
- [numberGroupSeparatorRe](I18nContext.md#numbergroupseparatorre)
- [size](I18nContext.md#size)
- [view](I18nContext.md#view)
- [Global](I18nContext.md#global)
- [fallbackLocale](I18nContext.md#fallbacklocale)

### Accessors

- [language](I18nContext.md#language)
- [locale](I18nContext.md#locale)

### Methods

- [[iterator]](I18nContext.md#[iterator])
- [clear](I18nContext.md#clear)
- [delete](I18nContext.md#delete)
- [entries](I18nContext.md#entries)
- [forEach](I18nContext.md#foreach)
- [formatCurrency](I18nContext.md#formatcurrency)
- [formatDecimal](I18nContext.md#formatdecimal)
- [formatNumber](I18nContext.md#formatnumber)
- [formatPercent](I18nContext.md#formatpercent)
- [get](I18nContext.md#get)
- [has](I18nContext.md#has)
- [keys](I18nContext.md#keys)
- [matchesLanguage](I18nContext.md#matcheslanguage)
- [normalizeNumberString](I18nContext.md#normalizenumberstring)
- [parseDate](I18nContext.md#parsedate)
- [parseFloat](I18nContext.md#parsefloat)
- [parseInt](I18nContext.md#parseint)
- [parseMoment](I18nContext.md#parsemoment)
- [render](I18nContext.md#render)
- [sepRegex](I18nContext.md#sepregex)
- [set](I18nContext.md#set)
- [setCurrency](I18nContext.md#setcurrency)
- [setNumber](I18nContext.md#setnumber)
- [setPercent](I18nContext.md#setpercent)
- [values](I18nContext.md#values)

## Constructors

### constructor

• **new I18nContext**(`locale?`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `locale?` | `string` \| `Locale` |

#### Defined in

src/i18n/context.ts:34

## Properties

### [toStringTag]

• **[toStringTag]**: `string` = `'AnketaI18nContext'`

#### Implementation of

Map.\_\_@toStringTag@490

#### Defined in

src/i18n/context.ts:160

___

### \_locale

• **\_locale**: `Locale`

#### Defined in

src/i18n/context.ts:20

___

### dateFormat

• **dateFormat**: `Locale`

#### Defined in

src/i18n/context.ts:27

___

### listSeparator

• **listSeparator**: `string` = `','`

#### Defined in

src/i18n/context.ts:26

___

### numberFormat

• **numberFormat**: `NumberFormat`

#### Defined in

src/i18n/context.ts:21

___

### numberFractionSeparator

• **numberFractionSeparator**: `string` = `'.'`

#### Defined in

src/i18n/context.ts:24

___

### numberFractionSeparatorRe

• **numberFractionSeparatorRe**: `RegExp`

#### Defined in

src/i18n/context.ts:25

___

### numberGroupSeparator

• **numberGroupSeparator**: `string` = `','`

#### Defined in

src/i18n/context.ts:22

___

### numberGroupSeparatorRe

• **numberGroupSeparatorRe**: `RegExp`

#### Defined in

src/i18n/context.ts:23

___

### size

• **size**: `number` = `0`

#### Implementation of

Map.size

#### Defined in

src/i18n/context.ts:30

___

### view

• **view**: `any` = `{}`

#### Defined in

src/i18n/context.ts:29

___

### Global

▪ `Static` **Global**: [`I18nContext`](I18nContext.md)

#### Defined in

src/i18n/context.ts:32

___

### fallbackLocale

▪ `Static` **fallbackLocale**: `Locale`

#### Defined in

src/i18n/context.ts:31

## Accessors

### language

• `get` **language**(): `string`

#### Returns

`string`

#### Defined in

src/i18n/context.ts:266

___

### locale

• `get` **locale**(): `Locale`

#### Returns

`Locale`

#### Defined in

src/i18n/context.ts:68

• `set` **locale**(`locale`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `locale` | `Locale` |

#### Returns

`void`

#### Defined in

src/i18n/context.ts:44

## Methods

### [iterator]

▸ **[iterator]**(): `IterableIterator`<[`string`, [`Value`](../modules.md#value)]\>

#### Returns

`IterableIterator`<[`string`, [`Value`](../modules.md#value)]\>

#### Implementation of

Map.\_\_@iterator@47

#### Defined in

src/i18n/context.ts:328

___

### clear

▸ **clear**(): `void`

#### Returns

`void`

#### Implementation of

Map.clear

#### Defined in

src/i18n/context.ts:162

___

### delete

▸ **delete**(`key`): `boolean`

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |

#### Returns

`boolean`

#### Implementation of

Map.delete

#### Defined in

src/i18n/context.ts:167

___

### entries

▸ **entries**(): `IterableIterator`<[`string`, [`Value`](../modules.md#value)]\>

#### Returns

`IterableIterator`<[`string`, [`Value`](../modules.md#value)]\>

#### Implementation of

Map.entries

#### Defined in

src/i18n/context.ts:316

___

### forEach

▸ **forEach**(`callbackfn`, `thisArg?`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `callbackfn` | (`value`: [`Value`](../modules.md#value), `key`: `string`, `map`: `Map`<`string`, [`Value`](../modules.md#value)\>) => `void` |
| `thisArg?` | `any` |

#### Returns

`void`

#### Implementation of

Map.forEach

#### Defined in

src/i18n/context.ts:178

___

### formatCurrency

▸ **formatCurrency**(`value`, `currency`): `string`

#### Parameters

| Name | Type |
| :------ | :------ |
| `value` | `number` \| `bigint` |
| `currency` | `string` |

#### Returns

`string`

#### Defined in

src/i18n/context.ts:305

___

### formatDecimal

▸ **formatDecimal**(`value`): `string`

#### Parameters

| Name | Type |
| :------ | :------ |
| `value` | `number` \| `bigint` |

#### Returns

`string`

#### Defined in

src/i18n/context.ts:286

___

### formatNumber

▸ **formatNumber**(`value`, `options?`): `string`

#### Parameters

| Name | Type |
| :------ | :------ |
| `value` | `number` \| `bigint` |
| `options?` | `NumberFormatOptions` |

#### Returns

`string`

#### Defined in

src/i18n/context.ts:272

___

### formatPercent

▸ **formatPercent**(`value`): `string`

#### Parameters

| Name | Type |
| :------ | :------ |
| `value` | `number` \| `bigint` |

#### Returns

`string`

#### Defined in

src/i18n/context.ts:297

___

### get

▸ **get**(`key`): `undefined` \| [`Value`](../modules.md#value)

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |

#### Returns

`undefined` \| [`Value`](../modules.md#value)

#### Implementation of

Map.get

#### Defined in

src/i18n/context.ts:186

___

### has

▸ **has**(`key`): `boolean`

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |

#### Returns

`boolean`

#### Implementation of

Map.has

#### Defined in

src/i18n/context.ts:193

___

### keys

▸ **keys**(): `IterableIterator`<`string`\>

#### Returns

`IterableIterator`<`string`\>

#### Implementation of

Map.keys

#### Defined in

src/i18n/context.ts:320

___

### matchesLanguage

▸ **matchesLanguage**(`t`): `boolean`

#### Parameters

| Name | Type |
| :------ | :------ |
| `t` | `undefined` \| `string` \| `number` \| `boolean` \| [`Translation`](Translation.md) \| [`Translations`](../modules.md#translations) \| [`Message`](Message.md) \| `Date` \| [`ComplexValue`](ComplexValue.md) \| `EvaluatorBaseValue`[] \| [`Evaluator`](Evaluator.md)<[`EvaluatorValue`](../modules.md#evaluatorvalue)\> |

#### Returns

`boolean`

#### Defined in

src/i18n/context.ts:80

___

### normalizeNumberString

▸ **normalizeNumberString**(`val`): `string`

#### Parameters

| Name | Type |
| :------ | :------ |
| `val` | `string` |

#### Returns

`string`

#### Defined in

src/i18n/context.ts:205

___

### parseDate

▸ **parseDate**(`val`): `Date`

#### Parameters

| Name | Type |
| :------ | :------ |
| `val` | `string` |

#### Returns

`Date`

#### Defined in

src/i18n/context.ts:228

___

### parseFloat

▸ **parseFloat**(`val`): `number`

#### Parameters

| Name | Type |
| :------ | :------ |
| `val` | `string` |

#### Returns

`number`

#### Defined in

src/i18n/context.ts:223

___

### parseInt

▸ **parseInt**(`val`): `number`

#### Parameters

| Name | Type |
| :------ | :------ |
| `val` | `string` |

#### Returns

`number`

#### Defined in

src/i18n/context.ts:218

___

### parseMoment

▸ **parseMoment**(`val`): `Moment`

#### Parameters

| Name | Type |
| :------ | :------ |
| `val` | `string` |

#### Returns

`Moment`

#### Defined in

src/i18n/context.ts:232

___

### render

▸ **render**(`t`): `string`

#### Parameters

| Name | Type |
| :------ | :------ |
| `t` | `undefined` \| `string` \| `number` \| `boolean` \| [`Translation`](Translation.md) \| [`Translations`](../modules.md#translations) \| [`Message`](Message.md) \| `Date` \| [`ComplexValue`](ComplexValue.md) \| `EvaluatorBaseValue`[] \| [`Evaluator`](Evaluator.md)<[`EvaluatorValue`](../modules.md#evaluatorvalue)\> |

#### Returns

`string`

#### Defined in

src/i18n/context.ts:90

___

### sepRegex

▸ `Private` **sepRegex**(`val`): `RegExp`

#### Parameters

| Name | Type |
| :------ | :------ |
| `val` | `string` |

#### Returns

`RegExp`

#### Defined in

src/i18n/context.ts:72

___

### set

▸ **set**(`key`, `value`): [`I18nContext`](I18nContext.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |
| `value` | [`Value`](../modules.md#value) |

#### Returns

[`I18nContext`](I18nContext.md)

#### Implementation of

Map.set

#### Defined in

src/i18n/context.ts:197

___

### setCurrency

▸ **setCurrency**(`key`, `value`, `currency`): [`I18nContext`](I18nContext.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |
| `value` | `number` \| `bigint` |
| `currency` | `string` |

#### Returns

[`I18nContext`](I18nContext.md)

#### Defined in

src/i18n/context.ts:256

___

### setNumber

▸ **setNumber**(`key`, `value`): [`I18nContext`](I18nContext.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |
| `value` | `number` \| `bigint` |

#### Returns

[`I18nContext`](I18nContext.md)

#### Defined in

src/i18n/context.ts:236

___

### setPercent

▸ **setPercent**(`key`, `value`): [`I18nContext`](I18nContext.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |
| `value` | `number` \| `bigint` |

#### Returns

[`I18nContext`](I18nContext.md)

#### Defined in

src/i18n/context.ts:246

___

### values

▸ **values**(): `IterableIterator`<[`Value`](../modules.md#value)\>

#### Returns

`IterableIterator`<[`Value`](../modules.md#value)\>

#### Implementation of

Map.values

#### Defined in

src/i18n/context.ts:324
