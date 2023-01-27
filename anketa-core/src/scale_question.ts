import { NumericQuestion, NumericValidator, QuestionType, ValidationContext } from '.'
import type { TextMessage } from './i18n'

export class ScaleQuestion extends NumericQuestion {
  step: Number = 1

  constructor (id: string, title: TextMessage, validator?: NumericValidator ) {
    super(id, title)
    this.questionType = QuestionType.Scale
    if (!ValidationContext) {
      validator = new NumericValidator()
      validator.min = 0
      validator.max = 100
      validator.decimals = 0
    }
    this._validator = validator
  }

  public read (o: any): this {
    super.read(o)
    if (Object.prototype.hasOwnProperty.call(o, 'step')) {
      this.step = o.step
    } else {
      this.step = 1
    }
    return this
  }

  public save (): any {
    const result = super.save()
    if (this.step !== 1) {
      result.step = this.step
    }
    return result
  }

  public get validator (): NumericValidator {
    return this._validator as NumericValidator
  }

  public set validator (validator: NumericValidator) {
    this._validator = validator
  }

  public get min (): number {
    return this.validator.min
  }

  public get max (): number {
    return this.validator.max
  }

  public get decimals (): number {
    return this.validator.decimals
  }
}
