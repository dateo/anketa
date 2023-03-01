import moment, { type Moment } from 'moment'
import { type I18nContext } from '../i18n'
import { Evaluator, FactEvaluator, type EvaluatorValue } from './evaluator'
import { type Serializable } from './serializable'

export type FactValue = EvaluatorValue | string[] | Evaluator<EvaluatorValue> | undefined

export class Fact implements Serializable {
  raw: EvaluatorValue | FactValue
  evaluator: Evaluator<EvaluatorValue> | undefined
  timestamp: number

  constructor (val?: FactValue) {
    if (val !== undefined && val !== '') {
      this.raw = val
      this.timestamp = Date.now()
    } else {
      this.timestamp = 0
    }
  }

  public setValue (val?: FactValue): void {
    if (this.raw !== val) {
      this.raw = val
      this.timestamp = Date.now()
    }
  }

  public read (o: any): this {
    if (Object.prototype.hasOwnProperty.call(o, 'value')) {
      if (typeof o.value === 'string') {
        if ((o.value.length > 1) && (o.value[0] === '`') && (o.value[o.value.length - 1] === '`')) {
          this.raw = new FactEvaluator(o.value.substring(1, o.value.length - 1), o.value)
        } else {
          const asDate = moment(o.fact)
          if (asDate.isValid()) {
            this.raw = asDate.toDate()
            this.timestamp = Date.now()
          } else {
            this.raw = o.fact
            this.timestamp = Date.now()
          }
        }
      } else {
        this.raw = o.value
        this.timestamp = Date.now()
      }
    }
    if (Object.prototype.hasOwnProperty.call(o, 'timestamp') && (o.timestamp !== undefined)) {
      this.timestamp = o.timestamp
    }
    return this
  }

  public save (): any {
    if (this.raw === undefined) {
      return null
    }
    let val = this.raw
    if (val instanceof Date) {
      val = '' + val.toISOString()
    }
    if (val instanceof Evaluator) {
      val = '`' + val.formula + '`'
    }
    return {
      value: val,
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
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    return this.raw.toString()
  }

  public getDateValue (i18nContext: I18nContext): Date {
    return i18nContext.parseDate(this.render(i18nContext))
  }

  public getMomentValue (i18nContext: I18nContext): Moment {
    if (this.raw instanceof Date) {
      return moment(this.raw)
    }
    return i18nContext.parseMoment(this.render(i18nContext))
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
