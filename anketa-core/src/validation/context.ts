import { Answer, type AnswerValue } from '../base/answer'
import { type I18nContext, MessageCollection, type OptionMap, type Options } from '../i18n'
import { Diagnostics } from './diagnostics'

export class ValidationContext {
  diagnostics: Diagnostics
  readonly messages: MessageCollection
  private _answer: Answer = new Answer('')

  history: any[] = new Array<any>()

  constructor (messages?: MessageCollection) {
    this.diagnostics = new Diagnostics()
    if (messages != null) {
      this.messages = messages
    } else {
      this.messages = MessageCollection.Global
    }
  }

  public get i18nContext (): I18nContext {
    return this.messages.i18nContext
  }

  public set i18nContext (ctx: I18nContext) {
    this.messages.i18nContext = ctx
  }

  public get value (): AnswerValue {
    return this._answer.raw
  }

  public get floatValue (): number {
    return this.i18nContext.parseFloat(this.answer.render(this.i18nContext))
  }

  public get intValue (): number {
    return this.i18nContext.parseInt(this.answer.render(this.i18nContext))
  }

  public get strValue (): string {
    return this.answer.render(this.i18nContext)
  }

  public get answer (): Answer {
    return this._answer
  }

  public set answer (answer: Answer) {
    this._answer = answer
  }

  public setAnswerValue (val?: AnswerValue): ValidationContext {
    this.answer = new Answer(val)
    this.diagnostics = new Diagnostics()
    return this
  }

  getOptions (options: Options): OptionMap {
    return this.messages.getOptions(options)
  }

  setCurrent (current: any): this {
    if ((this.history.length === 0) || (this.history[this.history.length - 1] !== current)) {
      this.history.push(current)
    }
    return this
  }

  get current (): any | undefined {
    if (this.history.length > 0) {
      return this.history[this.history.length - 1]
    }
    return undefined
  }
}
