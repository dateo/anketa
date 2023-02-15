import { Evaluator, readTextMessage, saveTextMessage, type TextMessage, Item, ItemType, Fact, type FactValue, QuestionType, type Validator, type ExecutionContext } from './'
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

  _visible: Evaluator

  evaluationId: number = 0
  // a validator to check the given fact
  _validator?: Validator

  private _fact: Fact

  constructor (id: string, type: QuestionType, title: TextMessage) {
    super(id, ItemType.Question, title)
    this.questionType = type
    this._fact = new Fact('')
    this._visible = new Evaluator('true')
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

    if (Object.prototype.hasOwnProperty.call(o, 'visible') && (o.visible !== undefined)) {
      this._visible = this._visible.read(o.visible)
    }

    if (Object.prototype.hasOwnProperty.call(o, 'fact') && (o.fact !== undefined)) {
      this._fact = this.fact.read(o.fact)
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
    if (this._visible) {
      result.visible = this._visible.save()
    }
    if (this._fact) {
      result.fact = this._fact.save()
    }
    return result
  }

  public get visible (): boolean {
    if (this.evaluationId === 0) {
      return false
    }
    console.log('RAW', this._visible)
    /* eslint no-debugger: 0 */
    debugger
    return this._visible._result !== false && this._visible._result !== 'false'
  }

  public get validator (): Validator {
    return this._validator ?? Question.DEFAULT_VALIDATOR
  }

  public set validator (validator: Validator) {
    this._validator = validator
  }

  public validate (ctx: ExecutionContext): ValidationContext {
    if (this.validator === undefined) {
      return new ValidationContext(this.fact)
    }
    return this.validator.validate(ctx, this.fact)
  }

  public get fact (): Fact {
    return this._fact
  }

  public set fact (fact: Fact) {
    this._fact = fact
  }

  public setFactValue (val?: FactValue): void {
    this._fact = new Fact(val)
  }
}
