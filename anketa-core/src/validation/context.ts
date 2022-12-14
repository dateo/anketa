import { I18nContext, MessageCollection, OptionMap, Options } from '../i18n'
import { Diagnostics } from './diagnostics'

export class ValidationContext {
  readonly diagnostics: Diagnostics
  readonly messages: MessageCollection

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
