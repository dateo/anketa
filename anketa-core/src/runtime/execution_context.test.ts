/* eslint-disable */
import { Catalog, ExecutionContext } from '..'

describe('testing Rendering ', () => {
  test('evaluation', () => {
    const ctx = new ExecutionContext(Catalog.default);
    ctx.evaluate()
    console.log(ctx)
  })
})
