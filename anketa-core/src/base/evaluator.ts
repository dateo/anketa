import { type Serializable } from './serializable'
import { type Fact } from './fact'
import { parseScript } from 'esprima'
import type * as ESTree from 'estree'
import * as ESTraverse from 'estraverse'

export type EvaluatorValue = boolean | string | number | Date | undefined

export type getter<T extends EvaluatorValue> = () => T
export type setter<T extends EvaluatorValue> = (newVal: T) => void

export class Evaluator<T extends EvaluatorValue> implements Serializable {
  // https://github.com/EricSmekens/jsep
  private _formula!: string
  private ast!: ESTree.Program
  readonly isEvaluator: boolean = true
  _result: EvaluatorValue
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
    this.formula = formula
  }

  isEvaluatorValue (val: any): boolean {
    if (val === undefined) {
      return true
    }
    if ((typeof val in ['number', 'boolean', 'string']) || (val instanceof Date)) {
      return true
    }
    return false
  }

  asEvaluatorValue (val: any): EvaluatorValue {
    if (val === undefined) {
      return true
    }
    if ((typeof val in ['number', 'boolean', 'string']) || (val instanceof Date)) {
      return val
    }
    return undefined
  }

  private parseScript (formula: string): ESTree.Program {
    const parseOptions = {
      jsx: false,
      range: false,
      loc: false,
      tolerant: true,
      tokens: false,
      comment: true
    }
    const ast = parseScript(formula, parseOptions, function (node, metadata) {
      console.log(node.type, node, metadata)
    })

    const visitor: ESTraverse.Visitor = {
      enter: function (node: ESTree.Node, parent: ESTree.Node | null) {
        if (node.type === 'FunctionExpression') {
          console.log('enter', node)
          //  return ESTraverse.VisitorOption.Skip
        }
        if (node.type === 'MemberExpression') {
          console.log('enter', node)
          //  return ESTraverse.VisitorOption.Skip
        }
        if ((node.type === 'Property') || (node.type === 'Identifier')) {
          console.log('enter', node)
          //  return ESTraverse.VisitorOption.Skip
        }
      },
      leave: function (node: ESTree.Node, parent: ESTree.Node | null) {
        console.log('leave', node)
        // if (node.type === 'VariableDeclarator') { console.log(node.id) }
      },
      fallback: function (this: ESTraverse.Controller, node: ESTree.Node): string[] {
        console.log('fallback', node)
        return []
      },
      keys: {}
    }
    ESTraverse.traverse(ast, visitor)
    console.log(visitor)

    return ast
  }

  public set formula (formula: string) {
    this._formula = formula
    this.ast = this.parseScript(formula)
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
    this.formula = o.trim()
    return this
  }

  public save (): any {
    return '`' + this.formula + '`'
  }

  public toString (): string {
    if (this._result === undefined) {
      return this.formula || ''
    }
    switch (typeof this._result) {
      case 'string': return this._result
      case 'boolean': return this._result ? 'true' : 'false'
      case 'number': return this._result.toString()
    }
    if (this._result instanceof Date) {
      return this._result.toISOString()
    }
    return this.formula || ''
  }
}

export class PropertyEvaluator<T extends EvaluatorValue> extends Evaluator<T> {
  constructor (formula: string, object: any, propertyName: string) {
    const getter = (): T => {
      return Object.prototype.hasOwnProperty.call(object, propertyName) as T
    }
    const setter = (newVal: T): void => {
      object[propertyName] = newVal
    }
    super(formula, getter, setter)
  }
}

export class FactEvaluator<T extends EvaluatorValue> extends Evaluator<T> {
  constructor (formula: string, fact: Fact) {
    const getter = (): T => {
      if (this.isEvaluatorValue(fact.raw)) {
        return this.asEvaluatorValue(fact.raw) as T
      }
      throw new Error('Evaluator holds incompatible type')
    }
    const setter = (newVal: T): void => {
      if (this.isEvaluatorValue(newVal)) {
        fact.raw = this.asEvaluatorValue(newVal)
      }
    }
    super(formula, getter, setter)
  }
}
