import { type Serializable } from './serializable'
import { parse, evaluate } from '../runtime/parser'

export type EvaluatorValue = boolean | string | number | undefined

export type getter<T> = () => T
export type setter<T> = (newVal: T) => void

export class Evaluator<T extends EvaluatorValue> implements Serializable {
  // https://github.com/EricSmekens/jsep
  private _formula: string

  _result: number | boolean | string | undefined
  _previousResult?: T
  readonly getter: getter<T>
  readonly setter: setter<T>

  constructor (formula: string, getter: getter<T>, setter: setter<T>) {
    formula = formula.trim()
    if (formula === '') {
      throw new Error('formula must not be empty')
    }
    this.getter = getter
    this.setter = setter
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

  public evaluate (context?: any): T {
    const ast = parse(this.formula)
    const result = evaluate(ast, context ?? {}) as T
    this.setter(result)
    return result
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

export class PropertyEvaluator<T extends EvaluatorValue> extends Evaluator<T> {
  constructor (formula: string, object: any, propertyName: string) {
    const getter = (): T => {
      console.log('GETTER', object, propertyName)
      return Object.prototype.hasOwnProperty.call(object, propertyName) as T
    }
    const setter = (newVal: T): void => {
      console.log('SETTER', object, propertyName, newVal)
      object[propertyName] = newVal
    }
    super(formula, getter, setter)
  }
}
