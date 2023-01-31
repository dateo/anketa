/* eslint-disable */
import { Catalog, RenderContext } from '../'

describe('testing Rendering ', () => {
  test('render default', () => {
    const ctx = new RenderContext(Catalog.default);
    let rendered = Catalog.default.render(ctx);
    expect(rendered).toBe(Catalog.default.title.toString())
    console.log(rendered)
  })
})
