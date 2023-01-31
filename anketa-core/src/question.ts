import { type TextMessage, Item, ItemType, QuestionType, type Validator } from './'
import { validatorFromAny } from './validation'

export abstract class Question extends Item {
  questionType: QuestionType
  /** longer description additonally to the title */
  description?: Text
  /** optional help message  */
  help?: Text
  // allow to skip the question options
  optional: boolean = false

  // a validator to check the given answer
  _validator?: Validator

  constructor (id: string, type: QuestionType, title: TextMessage) {
    super(id, ItemType.Question, title)
    this.questionType = type
  }

  public read (o: any): this {
    super.read(o);
    ['questionType'].forEach((required: string) => {
      if (!Object.prototype.hasOwnProperty.call(o, required)) {
        throw new Error("missing '" + required + "' attribute")
      }
    })
    if (typeof (o.questionType) === 'string') {
      this.questionType = (QuestionType[o.questionType] as any) as QuestionType
    } else {
      this.questionType = o.questionType as QuestionType
    }

    if (Object.prototype.hasOwnProperty.call(o, 'validator') && (o.validator !== undefined)) {
      this.validator = validatorFromAny(o.validator)
    }
    if (Object.prototype.hasOwnProperty.call(o, 'optional')) {
      this.optional = o.optional === true
    } else {
      this.optional = false
    }
    return this
  }

  public save (): any {
    const result = super.save()
    result.questionType = QuestionType[this.questionType]
    if (this.validator !== undefined) {
      result.validator = this.validator.save()
    }
    if (this.optional) {
      result.optional = this.optional
    }
    return result
  }

  public get validator (): Validator | undefined {
    return this._validator
  }

  public set validator (validator: Validator | undefined) {
    this._validator = validator
  }
}
