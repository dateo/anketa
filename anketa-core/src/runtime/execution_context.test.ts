/* eslint-disable */
import { Catalog, ExecutionContext, Question } from '..'

describe('testing Rendering ', () => {
  test('evaluation', () => {
    const catalog = Catalog.default.clone()
    catalog.item<Question>('personal.birthdate')?.setFactValue(new Date('1/1/1980'))
    const ctx = new ExecutionContext(catalog);
    ctx.evaluate()
    console.log(ctx)
  })
})
