import { type Serializable } from './serializable'

export type EvaluatorValue = boolean | string | number | undefined

export class Evaluator<T extends EvaluatorValue> implements Serializable {
  // https://github.com/EricSmekens/jsep
  private _formula: string
  private readonly _result: number | boolean | string | undefined
  private readonly _previousResult?: T

  constructor (formula: string) {
    formula = formula.trim()
    if (formula === '') {
      throw new Error('formula must not be empty')
    }
    this._formula = formula
  }

  public get formula (): string {
    return this._formula
  }

  public read (o: any): this {
    // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
    o = `${o}`
    if ((o.length > 1) && (o[0] === '`') && (o[o.length - 1] === '`')) {
      o = o.substring(1, o.length - 1)
    }
    this._formula = o.trim()
    return this
  }

  public save (): any {
    return '`' + this.formula + '`'
  }

  public toString (): string {
    if (this._result === undefined) {
      return this.formula
    }
    switch (typeof (this._result)) {
      case 'string': return this._result
      case 'boolean': return this._result ? 'true' : 'false'
      case 'number': return this._result.toString()
    }
  }
}
