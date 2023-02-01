import { readTextMessage, saveTextMessage, type TextMessage, Item, ItemType, Answer, type AnswerValue, QuestionType, type Validator } from './'
import { Diagnostics, ValidationContext, validatorFromAny } from './validation'

export abstract class Question extends Item {
  questionType: QuestionType
  /** longer description additonally to the title */
  description?: TextMessage
  /** optional help message  */
  help?: TextMessage
  // allow to skip the question options
  optional: boolean = false

  // a validator to check the given answer
  _validator?: Validator

  validationContext: ValidationContext

  private readonly _answer: Answer | undefined

  constructor (id: string, type: QuestionType, title: TextMessage) {
    super(id, ItemType.Question, title)
    this.questionType = type
    this.validationContext = new ValidationContext()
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

    if (Object.prototype.hasOwnProperty.call(o, 'help') && (o.help !== undefined)) {
      this.help = readTextMessage(o.help, this.path)
    }
    if (Object.prototype.hasOwnProperty.call(o, 'description') && (o.description !== undefined)) {
      this.description = readTextMessage(o.description, this.path)
    }

    return this
  }

  public save (): any {
    const result = super.save()
    result.questionType = QuestionType[this.questionType]
    if (this.help !== undefined) {
      result.help = saveTextMessage(this.help)
    }
    if (this.description !== undefined) {
      result.description = saveTextMessage(this.description)
    }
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

  public get answer (): Answer {
    return this.validationContext.answer
  }

  public set answer (answer: Answer) {
    this.validationContext.answer = answer
  }

  public setAnswerValue (val?: AnswerValue): void {
    this.validationContext.answer = new Answer(val)
  }

  public validate (): boolean {
    if (this.validator === undefined) {
      return true
    }
    this.validationContext.diagnostics = new Diagnostics()
    const result = this.validator.validate(this.validationContext)
    console.log(this.id, this.answer, result, this.validationContext.diagnostics.toString())
    return result
  }
}
