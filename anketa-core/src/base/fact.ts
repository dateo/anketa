import { type I18nContext } from '../i18n'
import { Evaluator, type EvaluatorValue } from './evaluator'
import { type Serializable } from './serializable'

export type FactValue = EvaluatorValue | string[] | Evaluator<EvaluatorValue> | undefined

export class Fact implements Serializable {
  raw: FactValue
  timestamp: number

  constructor (val?: FactValue) {
    if (val !== undefined && val !== '') {
      this.raw = val
      this.timestamp = Date.now()
    } else {
      this.timestamp = 0
    }
  }

  public read (o: any): this {
    if (Object.prototype.hasOwnProperty.call(o, 'value') && (o.fact !== undefined)) {
      this.raw = o.fact
      this.timestamp = Date.now()
    }
    if (Object.prototype.hasOwnProperty.call(o, 'timestamp') && (o.timestamp !== undefined)) {
      this.timestamp = o.timestamp
    }
    return this
  }

  public save (): any {
    if (this.raw === undefined) {
      return
    }
    return {
      value: this.raw,
      timestamp: this.timestamp
    }
  }

  public toString (): string {
    if (this.raw === undefined) {
      return ''
    }
    if (Array.isArray(this.raw)) {
      return this.raw.join(', ')
    }
    if (this.raw instanceof Evaluator) {
      this.raw.toString()
    }
    return this.raw.toString()
  }

  public getFloatValue (i18nContext: I18nContext): number {
    return i18nContext.parseFloat(this.render(i18nContext))
  }

  public getIntValue (i18nContext: I18nContext): number {
    return i18nContext.parseInt(this.render(i18nContext))
  }

  public getStrValue (i18nContext: I18nContext): string {
    return this.render(i18nContext)
  }

  render (ctx: I18nContext): string {
    return ctx.render(this.raw)
  }
}
