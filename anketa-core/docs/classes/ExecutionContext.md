[anketa-core](../README.md) / [Exports](../modules.md) / ExecutionContext

# Class: ExecutionContext

## Table of contents

### Constructors

- [constructor](ExecutionContext.md#constructor)

### Properties

- [cacheToken](ExecutionContext.md#cachetoken)
- [catalog](ExecutionContext.md#catalog)
- [custom](ExecutionContext.md#custom)
- [evaluationId](ExecutionContext.md#evaluationid)
- [i18nContext](ExecutionContext.md#i18ncontext)
- [messages](ExecutionContext.md#messages)
- [vm](ExecutionContext.md#vm)

### Methods

- [deepen](ExecutionContext.md#deepen)
- [evaluate](ExecutionContext.md#evaluate)
- [getNextCacheToken](ExecutionContext.md#getnextcachetoken)
- [getOptions](ExecutionContext.md#getoptions)

## Constructors

### constructor

• **new ExecutionContext**(`catalog?`, `i18nContext?`, `messages?`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `catalog?` | [`Catalog`](Catalog.md) |
| `i18nContext?` | [`I18nContext`](I18nContext.md) |
| `messages?` | [`MessageCollection`](MessageCollection.md) |

#### Defined in

src/runtime/execution_context.ts:17

## Properties

### cacheToken

• **cacheToken**: `number` = `0`

#### Defined in

src/runtime/execution_context.ts:10

___

### catalog

• **catalog**: [`Catalog`](Catalog.md)

#### Defined in

src/runtime/execution_context.ts:8

___

### custom

• **custom**: `any`

#### Defined in

src/runtime/execution_context.ts:15

___

### evaluationId

• **evaluationId**: `number` = `0`

#### Defined in

src/runtime/execution_context.ts:11

___

### i18nContext

• **i18nContext**: [`I18nContext`](I18nContext.md)

#### Defined in

src/runtime/execution_context.ts:7

___

### messages

• `Readonly` **messages**: [`MessageCollection`](MessageCollection.md)

#### Defined in

src/runtime/execution_context.ts:9

___

### vm

• `Optional` `Readonly` **vm**: `VM`

#### Defined in

src/runtime/execution_context.ts:12

## Methods

### deepen

▸ `Private` **deepen**(`obj`): `any`

#### Parameters

| Name | Type |
| :------ | :------ |
| `obj` | `any` |

#### Returns

`any`

#### Defined in

src/runtime/execution_context.ts:52

___

### evaluate

▸ **evaluate**(): `void`

#### Returns

`void`

#### Defined in

src/runtime/execution_context.ts:79

___

### getNextCacheToken

▸ **getNextCacheToken**(): `number`

#### Returns

`number`

#### Defined in

src/runtime/execution_context.ts:48

___

### getOptions

▸ **getOptions**(`options`): [`OptionMap`](OptionMap.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `options` | [`Options`](../modules.md#options) |

#### Returns

[`OptionMap`](OptionMap.md)

#### Defined in

src/runtime/execution_context.ts:44
