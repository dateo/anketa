import { MessageCollection, I18nContext, Catalog, itemFromAny, type Options, type OptionMap, type Hierarchical, Evaluator, Question } from '..'
import { parse, evaluate } from './parser'

export class ExecutionContext {
  i18nContext: I18nContext
  catalog: Catalog
  readonly messages: MessageCollection
  cacheToken: number = 0
  evaluationId: number = 0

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
    this.evaluate()
  }

  getOptions (options: Options): OptionMap {
    return this.messages.getOptions(options)
  }

  public getNextCacheToken (): number {
    return this.cacheToken++
  }

  public evaluate (): void {
    const items = this.catalog.children.getFlatMap()
    const toResolveAst = {} as any
    const toResolveEvaluators = {} as any
    const resolved = {} as any
    items.forEach((item: Hierarchical) => {
      const id = item.path.substring(this.catalog.id.length + 1)

      if (item instanceof Question) {
        if (item.fact instanceof Evaluator) {
          const ast = parse(item.fact.formula)
          // const result = evaluate(ast, {})
          toResolveAst[id] = ast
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
          const ast = parse(value.formula)
          toResolveEvaluators[id + '.' + key] = value
          toResolveAst[id + '.' + key] = ast
        }
      }
      // iterate attibutes...
    })

    function getOpenResolves (ast: parse.Expression, target?: string[]): string[] | undefined {
      let children: parse.Expression[] | undefined

      switch (ast.type) {
        case 'ArrayExpression': {
          children = ast.elements as parse.Expression[]
          break
        }
        case 'Compound': {
          children = ast.body as parse.Expression[]
          break
        }
        case 'BinaryExpression': {
          children = [ast.left, ast.right] as parse.Expression[]
          break
        }
        case 'CallExpression': {
          children = ast.arguments as parse.Expression[]
          break
        }
        case 'ConditionalExpression': {
          children = [ast.test, ast.consequent, ast.alternate] as parse.Expression[]
          break
        }
        case 'MemberExpression': {
          children = [ast.object, ast.property] as parse.Expression[]
          break
        }
        case 'UnaryExpression': {
          children = [ast.argument] as parse.Expression[]
          break
        }
        case 'Identifier': {
          if (target === undefined) {
            target = new Array<string>()
          }
          target.push(ast.name as string)
          break
        }
      }

      if ((children) && (children.length > 0)) {
        children.forEach(child => {
          target = getOpenResolves(child, target)
        })
      }
      return target
    }

    let nResolved = 0
    do {
      nResolved = 0
      for (const k in toResolveAst) {
        const openResolves = getOpenResolves(toResolveAst[k] as parse.Expression)
        if ((openResolves) && (openResolves.length > 0)) {
          for (let i = openResolves.length - 1; i > -1; i--) {
            const r = openResolves[i]
            if (Object.prototype.hasOwnProperty.call(resolved, r)) {
              openResolves.pop()
            }
          }
        }
        if ((!openResolves) || (openResolves.length === 0)) {
          resolved[k] = evaluate(toResolveAst[k], resolved)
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
