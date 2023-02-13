import { Evaluator } from './evaluator'

describe('testing Evaluator class ', () => {
  test('empty formula should be rejected', () => {
    expect(() => { const test = new Evaluator('') }).toThrow()
  })

  test('to string ', () => {
    let test = new Evaluator('3+2')
    expect(test.toString()).toBe('3+2')

    test = new Evaluator('true')
    expect(test.toString()).toBe('true')
  })
})
