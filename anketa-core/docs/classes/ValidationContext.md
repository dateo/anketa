[anketa-core](../README.md) / [Exports](../modules.md) / ValidationContext

# Class: ValidationContext

## Table of contents

### Constructors

- [constructor](ValidationContext.md#constructor)

### Properties

- [\_fact](ValidationContext.md#_fact)
- [ctx](ValidationContext.md#ctx)
- [diagnostics](ValidationContext.md#diagnostics)
- [history](ValidationContext.md#history)

### Accessors

- [current](ValidationContext.md#current)
- [fact](ValidationContext.md#fact)
- [hasError](ValidationContext.md#haserror)
- [hasProblems](ValidationContext.md#hasproblems)
- [valid](ValidationContext.md#valid)
- [value](ValidationContext.md#value)

### Methods

- [setCurrent](ValidationContext.md#setcurrent)
- [setFactValue](ValidationContext.md#setfactvalue)

## Constructors

### constructor

• **new ValidationContext**(`fact`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `fact` | [`Fact`](Fact.md)<[`EvaluatorValue`](../modules.md#evaluatorvalue)\> |

#### Defined in

src/validation/context.ts:14

## Properties

### \_fact

• `Private` **\_fact**: [`Fact`](Fact.md)<[`EvaluatorValue`](../modules.md#evaluatorvalue)\>

#### Defined in

src/validation/context.ts:11

___

### ctx

• **ctx**: `undefined` \| [`ExecutionContext`](ExecutionContext.md)

#### Defined in

src/validation/context.ts:12

___

### diagnostics

• **diagnostics**: [`Diagnostics`](Diagnostics.md)

#### Defined in

src/validation/context.ts:9

___

### history

• **history**: `any`[]

#### Defined in

src/validation/context.ts:10

## Accessors

### current

• `get` **current**(): `any`

#### Returns

`any`

#### Defined in

src/validation/context.ts:88

___

### fact

• `get` **fact**(): [`Fact`](Fact.md)<[`EvaluatorValue`](../modules.md#evaluatorvalue)\>

public get floatValue (): number {
  return this.i18nContext.parseFloat(this.fact.render(this.i18nContext))
}

public get intValue (): number {
  return this.i18nContext.parseInt(this.fact.render(this.i18nContext))
}

public get strValue (): string {
  return this.fact.render(this.i18nContext)
}

#### Returns

[`Fact`](Fact.md)<[`EvaluatorValue`](../modules.md#evaluatorvalue)\>

#### Defined in

src/validation/context.ts:63

• `set` **fact**(`fact`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `fact` | [`Fact`](Fact.md)<[`EvaluatorValue`](../modules.md#evaluatorvalue)\> |

#### Returns

`void`

#### Defined in

src/validation/context.ts:67

___

### hasError

• `get` **hasError**(): `boolean`

#### Returns

`boolean`

#### Defined in

src/validation/context.ts:23

___

### hasProblems

• `get` **hasProblems**(): `boolean`

#### Returns

`boolean`

#### Defined in

src/validation/context.ts:32

___

### valid

• `get` **valid**(): `boolean`

#### Returns

`boolean`

#### Defined in

src/validation/context.ts:41

___

### value

• `get` **value**(): [`FactValue`](../modules.md#factvalue)

#### Returns

[`FactValue`](../modules.md#factvalue)

#### Defined in

src/validation/context.ts:19

## Methods

### setCurrent

▸ **setCurrent**(`current`): [`ValidationContext`](ValidationContext.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `current` | `any` |

#### Returns

[`ValidationContext`](ValidationContext.md)

#### Defined in

src/validation/context.ts:81

___

### setFactValue

▸ **setFactValue**(`val?`, `i18nContext?`): [`ValidationContext`](ValidationContext.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `val?` | [`EvaluatorValue`](../modules.md#evaluatorvalue) |
| `i18nContext?` | [`I18nContext`](I18nContext.md) |

#### Returns

[`ValidationContext`](ValidationContext.md)

#### Defined in

src/validation/context.ts:71
