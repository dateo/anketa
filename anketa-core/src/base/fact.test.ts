import moment from 'moment'
import { Fact, I18nContext } from '..'
import { NumberFact } from './fact'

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

    const factArray = new Fact<string[]>(['1', '2'])
    expect(factArray.toString()).toBe('1, 2')
  })

  test('simple serialization', () => {
    {
      let fact = new Fact('text')
      const obj = fact.save()
      const read = new Fact()
      read.read(obj)
      expect(read).toEqual(fact)
    }

    {
      let fact = new Fact(1)
      const obj = fact.save()
      const read = new Fact()
      read.read(obj)
      expect(read).toEqual(fact)
    }
    {
      let fact = new Fact(1.5)
      const obj = fact.save()
      const read = new Fact()
      read.read(obj)
      expect(read).toEqual(fact)
    }

    {
      let fact = new Fact(moment())
      const obj = fact.save()
      const read = new Fact()
      read.read(obj)
      expect(read).toEqual(fact)
    }

    {
      let fact = new Fact(undefined)
      const obj = fact.save()
      const read = new Fact()
      read.read(obj)
      expect(read).toEqual(fact)
    }

  })

  test('complex serialization', () => {
    {
      let fact = new Fact({
        _type: 'SomeObject',
        value: 123,
        name: 'name'
      })
      const obj = fact.save()
      const read = new Fact()
      read.read(obj)
      expect(read).toEqual(fact)
    }

    {
      let fact = new Fact( {
        _type: 'SomeObject',
        value: 123,
        name: 'name'
      })
      const obj = fact.save()
      const read = new Fact()
      read.read(obj)
      expect(read).toEqual(fact)
    }
  })
})
