import { type ExecutionContext } from '../base'
import { Answer, type AnswerValue } from '../base/answer'
import { Diagnostics } from './diagnostics'

export class ValidationContext {
  diagnostics: Diagnostics
  history: any[] = new Array<any>()
  private _answer: Answer = new Answer('')
  ctx: ExecutionContext | undefined

  constructor (answer: Answer) {
    this.diagnostics = new Diagnostics()
    this._answer = answer
  }

  public get value (): AnswerValue {
    return this._answer.raw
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
    return this.i18nContext.parseFloat(this.answer.render(this.i18nContext))
  }

  public get intValue (): number {
    return this.i18nContext.parseInt(this.answer.render(this.i18nContext))
  }

  public get strValue (): string {
    return this.answer.render(this.i18nContext)
  }
 */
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
