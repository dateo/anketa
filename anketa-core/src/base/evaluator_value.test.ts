/* eslint-disable @typescript-eslint/no-unused-vars */
import { Evaluator, PropertyEvaluator } from './evaluator'

describe('testing Evaluator class ', () => {
  test('empty formula should be rejected', () => {
    expect(() => { const test = new Evaluator<any>('', () => { return undefined }, (newVal: any) => {}) }).toThrow()
  })

  test('to string ', () => {
    const x = {
      n: 0,
      b: false
    }

    let test = new PropertyEvaluator('3+2', x, 'n')
    expect(test.evaluate()).toBe(5)

    test = new PropertyEvaluator('true', x, 'b')
    expect(test.evaluate()).toBe(true)
  })
})
