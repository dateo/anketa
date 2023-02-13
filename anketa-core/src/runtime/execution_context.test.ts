/* eslint-disable */
import { Catalog, Evaluator, ExecutionContext } from '..'

describe('testing Rendering ', () => {
  test('evaluation', () => {
    const ctx = new ExecutionContext(Catalog.default);
    ctx.evaluate()
    console.log(ctx)
  })
})
