import { Fact, I18nContext } from '..'
import { FactValue, NumberFact } from './fact'

describe('testing Fact', () => {
  test('constructor', () => {
    let fact = new Fact('text')
    expect(fact.raw).toBe('text')
    expect(fact.toString()).toBe('text')

    fact = new NumberFact(100)
    expect(fact.raw).toBe(100)
    expect(fact.toString()).toBe('100')

    fact = new NumberFact(1000)
    expect(fact.raw).toBe(1000)
    expect(fact.toString()).toBe('1000')
    expect(fact.render(new I18nContext('en-US'))).toBe('1,000')
    expect(fact.render(new I18nContext('de-de'))).toBe('1.000')

    fact = new Fact()
    expect(fact.raw).toBe(undefined)
    expect(fact.toString()).toBe('')

    let factArray = new Fact<string[]>(['1', '2'])
    expect(factArray.toString()).toBe('1, 2')
  })
})
