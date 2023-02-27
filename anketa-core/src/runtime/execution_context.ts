import { MessageCollection, I18nContext, Catalog, itemFromAny, type Options, type OptionMap, type Hierarchical, Evaluator, Question, type EvaluatorValue } from '..'
import { VM, VMScript } from 'vm2'
import { parseScript } from 'esprima'
import type * as ESTree from 'estree'
import * as ESTraverse from 'estraverse'

export class ExecutionContext {
  i18nContext: I18nContext
  catalog: Catalog
  readonly messages: MessageCollection
  cacheToken: number = 0
  evaluationId: number = 0
  readonly vm: VM
  readonly sandbox: any = {
    $catalog: {} as any
  }

  // hold what every you additionaly need here
  custom: any

  constructor (catalog?: Catalog, i18nContext?: I18nContext, messages?: MessageCollection) {
    if (catalog === undefined) {
      catalog = new Catalog('empty', 'Empty')
    }
    if (i18nContext !== undefined) {
      this.i18nContext = i18nContext
    } else {
      this.i18nContext = I18nContext.Global
    }
    if (messages !== undefined) {
      this.messages = messages
    } else {
      this.messages = MessageCollection.Global
    }
    const ser = catalog.save()
    this.catalog = itemFromAny(ser) as Catalog
    // see: https://github.com/patriksimek/vm2#nodevm
    this.vm = new VM({
      timeout: 1000,
      allowAsync: false,
      sandbox: this.sandbox
    })
    this.evaluate()
  }

  getOptions (options: Options): OptionMap {
    return this.messages.getOptions(options)
  }

  public getNextCacheToken (): number {
    return this.cacheToken++
  }

  private deepen (obj: any): any {
    const result = this.sandbox

    // For each object path (property key) in the object
    for (const objectPath in obj) {
      // Split path into component parts
      const parts = objectPath.split('.')

      // Create sub-objects along path as needed
      let target = result
      while (parts.length > 1) {
        const part = parts.shift()
        if (typeof part === 'string') {
          target = target[part] = target[part] || {}
        }
      }

      // Set value at end of path
      target[parts[0]] = obj[objectPath]
    }

    return result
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
    return ast
  }

  public evaluate (): void {
    const items = this.catalog.children.getFlatMap()
    const toResolveAst = {} as any
    const toResolveFormulas = {} as any
    const toResolveEvaluators = {} as any
    const resolved = {} as any
    items.forEach((item: Hierarchical) => {
      const id = item.path.substring(this.catalog.id.length + 1)

      if (item instanceof Question) {
        if (item.fact.raw && (item.fact.raw instanceof Evaluator)) {
          const e = item.fact.raw as Evaluator<EvaluatorValue>
          console.log(e.formula)
          const ast = this.parseScript(e.formula)
          // const result = evaluate(ast, {})
          toResolveAst[id] = ast
          toResolveFormulas[id] = e.formula
          toResolveEvaluators[id] = item.fact
          resolved[id + '.value'] = undefined
          resolved[id + '.old'] = item.fact.raw
        } else {
          resolved[id + '.value'] = item.fact.raw
          resolved[id + '.old'] = item.fact.raw
        }
      }
      for (const [key, value] of Object.entries(item)) {
        if (key === '_fact') {
          continue
        }
        if (value instanceof Evaluator) {
          const ast = this.parseScript(value.formula)
          toResolveEvaluators[id + '.' + key] = value
          toResolveAst[id + '.' + key] = ast
        }
      }
      // iterate attibutes...
    })

    function getOpenResolves (ast: ESTree.Node, target?: string[]): string[] | undefined {
      const visitor: ESTraverse.Visitor = {
        enter: function (node: ESTree.Node, parent: ESTree.Node | null) {
          console.log('enter', node)
          // if (node.type === 'FunctionExpression' || node.type === 'FunctionDeclaration') { return ESTraverse.VisitorOption.Skip }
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

      /**
      let children: ESTree.Expression[] | undefined
      switch (ast.type) {
        case 'ArrayExpression': {
          children = ast.elements as ESTree.Expression[]
          break
        }
        /*
        case 'Compound': {
          children = ast.body as ESTree.Expression[]
          break
        }
        * /

        case 'BinaryExpression': {
          children = [ast.left, ast.right] as ESTree.Expression[]
          break
        }
        case 'CallExpression': {
          children = ast.arguments as ESTree.Expression[]
          break
        }
        case 'ConditionalExpression': {
          children = [ast.test, ast.consequent, ast.alternate] as ESTree.Expression[]
          break
        }
        case 'MemberExpression': {
          children = [ast.object, ast.property] as ESTree.Expression[]
          break
        }
        case 'UnaryExpression': {
          children = [ast.argument] as ESTree.Expression[]
          break
        }
        case 'Identifier': {
          if (target === undefined) {
            target = new Array<string>()
          }
          target.push(ast.name)
          break
        }
      }

      if ((children) && (children.length > 0)) {
        children.forEach(child => {
          target = getOpenResolves(child, target)
        })
      }
      */
      return target
    }

    let nResolved = 0
    do {
      nResolved = 0
      for (const k in toResolveAst) {
        const openResolves = getOpenResolves(toResolveAst[k].body as ESTree.Expression)
        if ((openResolves) && (openResolves.length > 0)) {
          for (let i = openResolves.length - 1; i > -1; i--) {
            const r = openResolves[i]
            if (Object.prototype.hasOwnProperty.call(resolved, r)) {
              openResolves.pop()
            }
          }
        }
        if ((!openResolves) || (openResolves.length === 0)) {
          const deepened = this.deepen(resolved)
          for (const k in deepened) {
            this.vm.setGlobal(k, deepened[k])
          }
          const script = new VMScript(toResolveFormulas[k] as string)
          const result = this.vm.run(script)
          resolved[k] = result
          if (toResolveEvaluators[k] instanceof Evaluator) {
            toResolveEvaluators[k].setter(resolved[k])
          }
          nResolved++
          // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
          delete toResolveAst[k]
        }
      }
    } while ((toResolveAst.length > 0) && (nResolved > 0))

    // console.log('toResolve', toResolve)
    // console.log('resolved', resolved)
    this.evaluationId++
    items.forEach((item: Hierarchical) => {
      if (item instanceof Question) {
        item.evaluationId = this.evaluationId
      }
    })
  }
}
