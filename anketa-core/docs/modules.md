[anketa-core](README.md) / Exports

# anketa-core

## Table of contents

### Enumerations

- [ItemType](enums/ItemType.md)
- [OptionsType](enums/OptionsType.md)
- [OptionsValidatorType](enums/OptionsValidatorType.md)
- [QuestionType](enums/QuestionType.md)
- [Severity](enums/Severity.md)
- [TextValidatorType](enums/TextValidatorType.md)
- [ValidatorType](enums/ValidatorType.md)

### Classes

- [Catalog](classes/Catalog.md)
- [ComplexQuestion](classes/ComplexQuestion.md)
- [ComplexValue](classes/ComplexValue.md)
- [DateQuestion](classes/DateQuestion.md)
- [DateValidator](classes/DateValidator.md)
- [Diagnostic](classes/Diagnostic.md)
- [Diagnostics](classes/Diagnostics.md)
- [Evaluator](classes/Evaluator.md)
- [ExecutionContext](classes/ExecutionContext.md)
- [Fact](classes/Fact.md)
- [Group](classes/Group.md)
- [HierarchyObject](classes/HierarchyObject.md)
- [HierarchyObjectCollection](classes/HierarchyObjectCollection.md)
- [I18nContext](classes/I18nContext.md)
- [Item](classes/Item.md)
- [LikertQuestion](classes/LikertQuestion.md)
- [LikertScale](classes/LikertScale.md)
- [Link](classes/Link.md)
- [ListQuestion](classes/ListQuestion.md)
- [MarkdownValidator](classes/MarkdownValidator.md)
- [Matrix](classes/Matrix.md)
- [Message](classes/Message.md)
- [MessageCollection](classes/MessageCollection.md)
- [NumericQuestion](classes/NumericQuestion.md)
- [NumericValidator](classes/NumericValidator.md)
- [OpenQuestion](classes/OpenQuestion.md)
- [OptionMap](classes/OptionMap.md)
- [OptionsQuestion](classes/OptionsQuestion.md)
- [OptionsValidator](classes/OptionsValidator.md)
- [Page](classes/Page.md)
- [PathSegment](classes/PathSegment.md)
- [Question](classes/Question.md)
- [Row](classes/Row.md)
- [ScaleQuestion](classes/ScaleQuestion.md)
- [ScaleValidator](classes/ScaleValidator.md)
- [Section](classes/Section.md)
- [SuggestionsQuestion](classes/SuggestionsQuestion.md)
- [TextValidator](classes/TextValidator.md)
- [Translation](classes/Translation.md)
- [User](classes/User.md)
- [ValidationContext](classes/ValidationContext.md)
- [ValidationError](classes/ValidationError.md)
- [ValidationInfo](classes/ValidationInfo.md)
- [ValidationWarning](classes/ValidationWarning.md)
- [Validator](classes/Validator.md)

### Interfaces

- [DiagnosticInfo](interfaces/DiagnosticInfo.md)
- [Hierarchical](interfaces/Hierarchical.md)
- [Identifiable](interfaces/Identifiable.md)
- [Serializable](interfaces/Serializable.md)

### Type Aliases

- [EvaluatorValue](modules.md#evaluatorvalue)
- [FactValue](modules.md#factvalue)
- [Options](modules.md#options)
- [TextMessage](modules.md#textmessage)
- [Translations](modules.md#translations)
- [Value](modules.md#value)

### Variables

- [ComplexFactory](modules.md#complexfactory)
- [GlobalMessages](modules.md#globalmessages)
- [validId](modules.md#validid)
- [validPath](modules.md#validpath)

### Functions

- [isHierarchyObject](modules.md#ishierarchyobject)
- [itemFromAny](modules.md#itemfromany)
- [questionFromAny](modules.md#questionfromany)
- [readTextMessage](modules.md#readtextmessage)
- [saveTextMessage](modules.md#savetextmessage)
- [validText](modules.md#validtext)
- [validatorFromAny](modules.md#validatorfromany)

## Type Aliases

### EvaluatorValue

Ƭ **EvaluatorValue**: `EvaluatorBaseValue` \| `EvaluatorBaseValue`[] \| `undefined`

#### Defined in

src/base/evaluator.ts:13

___

### FactValue

Ƭ **FactValue**: [`EvaluatorValue`](modules.md#evaluatorvalue) \| [`Evaluator`](classes/Evaluator.md)<[`EvaluatorValue`](modules.md#evaluatorvalue)\> \| `undefined`

#### Defined in

src/base/fact.ts:6

___

### Options

Ƭ **Options**: `string` \| `Map`<`string`, [`TextMessage`](modules.md#textmessage)\>

#### Defined in

src/i18n/text_message.ts:5

___

### TextMessage

Ƭ **TextMessage**: [`Translation`](classes/Translation.md) \| [`Translations`](modules.md#translations) \| [`Message`](classes/Message.md) \| `string`

#### Defined in

src/i18n/text_message.ts:4

___

### Translations

Ƭ **Translations**: [`Translation`](classes/Translation.md)[]

#### Defined in

src/i18n/message.ts:37

___

### Value

Ƭ **Value**: `string` \| `number` \| `ValueFunction`

#### Defined in

src/i18n/value.ts:2

## Variables

### ComplexFactory

• `Const` **ComplexFactory**: `Factory`

#### Defined in

src/base/complex/complex_factory.ts:44

___

### GlobalMessages

• `Const` **GlobalMessages**: [`MessageCollection`](classes/MessageCollection.md) = `MessageCollection.Global`

#### Defined in

src/i18n/message_collections.ts:146

___

### validId

• `Const` **validId**: `RegExp`

#### Defined in

src/base/identifiable.ts:3

___

### validPath

• `Const` **validPath**: `RegExp`

#### Defined in

src/base/identifiable.ts:4

## Functions

### isHierarchyObject

▸ **isHierarchyObject**(`t`): t is HierarchyObject<Hierarchical\>

#### Parameters

| Name | Type |
| :------ | :------ |
| `t` | [`Hierarchical`](interfaces/Hierarchical.md) |

#### Returns

t is HierarchyObject<Hierarchical\>

#### Defined in

src/base/hierachical.ts:12

___

### itemFromAny

▸ **itemFromAny**(`src`): [`Item`](classes/Item.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `src` | `any` |

#### Returns

[`Item`](classes/Item.md)

#### Defined in

src/item_factory.ts:66

___

### questionFromAny

▸ **questionFromAny**(`src`): [`Question`](classes/Question.md)<[`EvaluatorValue`](modules.md#evaluatorvalue)\>

#### Parameters

| Name | Type |
| :------ | :------ |
| `src` | `any` |

#### Returns

[`Question`](classes/Question.md)<[`EvaluatorValue`](modules.md#evaluatorvalue)\>

#### Defined in

src/item_factory.ts:5

___

### readTextMessage

▸ **readTextMessage**(`o`, `path`): [`TextMessage`](modules.md#textmessage)

#### Parameters

| Name | Type |
| :------ | :------ |
| `o` | `any` |
| `path` | `string` |

#### Returns

[`TextMessage`](modules.md#textmessage)

#### Defined in

src/i18n/text_message.ts:33

___

### saveTextMessage

▸ **saveTextMessage**(`msg`): `any`

#### Parameters

| Name | Type |
| :------ | :------ |
| `msg` | [`TextMessage`](modules.md#textmessage) |

#### Returns

`any`

#### Defined in

src/i18n/text_message.ts:20

___

### validText

▸ **validText**(`text`): `boolean`

#### Parameters

| Name | Type |
| :------ | :------ |
| `text` | [`TextMessage`](modules.md#textmessage) |

#### Returns

`boolean`

#### Defined in

src/i18n/text_message.ts:7

___

### validatorFromAny

▸ **validatorFromAny**(`src`): [`Validator`](classes/Validator.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `src` | `any` |

#### Returns

[`Validator`](classes/Validator.md)

#### Defined in

src/validation/validator_factory.ts:10
