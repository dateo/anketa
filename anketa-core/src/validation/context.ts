import { type ExecutionContext } from '../runtime'
import { Fact, type FactValue } from '../base/fact'
import { Diagnostics } from './diagnostics'
import { I18nContext } from '../i18n'

export class ValidationContext {
  diagnostics: Diagnostics
  history: any[] = new Array<any>()
  private _fact: Fact = new Fact('')
  ctx: ExecutionContext | undefined

  constructor (fact: Fact) {
    this.diagnostics = new Diagnostics()
    this._fact = fact
  }

  public get value (): FactValue {
    return this._fact.raw
  }

  public get hasError (): boolean {
    return this.diagnostics.hasError
  }

  public get hasProblems (): boolean {
    return this.diagnostics.hasProblems
  }

  public get valid (): boolean {
    return !this.diagnostics.hasProblems
  }

  /**
  public get floatValue (): number {
    return this.i18nContext.parseFloat(this.fact.render(this.i18nContext))
  }

  public get intValue (): number {
    return this.i18nContext.parseInt(this.fact.render(this.i18nContext))
  }

  public get strValue (): string {
    return this.fact.render(this.i18nContext)
  }
 */
  public get fact (): Fact {
    return this._fact
  }

  public set fact (fact: Fact) {
    this._fact = fact
  }

  public setFactValue (val?: FactValue, i18nContext?: I18nContext): ValidationContext {
    if (this.fact) {
      this.fact.setValue(val, i18nContext)
    } else {
      this.fact = new Fact(val)
    }
    this.diagnostics = new Diagnostics()
    return this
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
