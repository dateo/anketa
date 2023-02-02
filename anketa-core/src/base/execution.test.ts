/* eslint-disable */
import { Catalog, ExecutionContext } from '..'

describe('testing Rendering ', () => {
  test('render default', () => {
    const ctx = new ExecutionContext(Catalog.default);
    let rendered = Catalog.default.render(ctx);
    expect(rendered).toBe("Default Catalog")
    console.log(rendered)
  })
})
