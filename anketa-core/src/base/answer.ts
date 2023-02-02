import { type I18nContext } from '../i18n'

export type AnswerValue = boolean | string | string[] | number | undefined

export class Answer {
  raw: AnswerValue
  timestamp: number

  constructor (val?: AnswerValue) {
    if (val !== undefined && val !== '') {
      this.raw = val
      this.timestamp = Date.now()
    } else {
      this.timestamp = 0
    }
  }

  public toString (): string {
    if (this.raw === undefined) {
      return ''
    }
    if (Array.isArray(this.raw)) {
      return this.raw.join(', ')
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
