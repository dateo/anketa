import { type ComplexValue, Question, QuestionType } from '.'
import { ComplexFactory } from './base/complex'
import type { TextMessage } from './i18n'

export class ComplexQuestion extends Question<ComplexValue> {
  complexType: string

  constructor (id: string, title: TextMessage, complexType: string) {
    super(id, QuestionType.Complex, title)
    if (!ComplexFactory.isClassRegistered(complexType)) {
      throw new Error('Class ' + complexType + ' is not registered')
    }
    this.complexType = complexType
  }

  public read (o: any): this {
    super.read(o)
    if (Object.prototype.hasOwnProperty.call(o, 'complexType') && (o.complexType !== undefined)) {
      this.complexType = o.complexType
    }
    if (this.fact?.raw) {
      this.complexType = (this.fact.raw as ComplexValue)._type
    }

    return this
  }

  public save (): any {
    const result = super.save()
    if (!this.fact.raw) {
      result.complexType = this.complexType
    }
    return result
  }

  public newValue (init?: any): ComplexValue {
    this.setFactValue(ComplexFactory.new(this.complexType, init))
    return this.fact.raw as ComplexValue
  }
}
