import { readTextMessage, saveTextMessage, type TextMessage, Item, ItemType, Answer, type AnswerValue, QuestionType, type Validator, type ExecutionContext } from './'
import { TextValidator, ValidationContext, validatorFromAny } from './validation'

export abstract class Question extends Item {
  static readonly DEFAULT_VALIDATOR = new TextValidator()
  questionType: QuestionType
  /** longer description additonally to the title */
  description?: TextMessage
  /** optional help message  */
  help?: TextMessage
  // allow to skip the question options
  optional: boolean = false

  // a validator to check the given answer
  _validator?: Validator

  private _answer: Answer

  constructor (id: string, type: QuestionType, title: TextMessage) {
    super(id, ItemType.Question, title)
    this.questionType = type
    this._answer = new Answer('')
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
    if (this._validator !== undefined) {
      result.validator = this._validator.save()
    }
    if (this.optional) {
      result.optional = this.optional
    }
    return result
  }

  public get validator (): Validator {
    return this._validator ?? Question.DEFAULT_VALIDATOR
  }

  public set validator (validator: Validator) {
    this._validator = validator
  }

  public get answer (): Answer {
    return this._answer
  }

  public set answer (answer: Answer) {
    this._answer = answer
  }

  public setAnswerValue (val?: AnswerValue): void {
    this._answer = new Answer(val)
  }

  public validate (ctx: ExecutionContext): ValidationContext {
    if (this.validator === undefined) {
      return new ValidationContext(this.answer)
    }
    return this.validator.validate(ctx, this.answer)
  }
}
