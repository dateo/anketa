import { NumericValidator, ValidationContext } from '..'

describe('testing NumericValidator class', () => {
  test('constructor', () => {
    const validator = new NumericValidator()
    expect(() => { validator.decimals = -1 }).toThrow()
  })

  test('validate', () => {
    const ctx = new ValidationContext()
    const validator = new NumericValidator()

    expect(validator.validate('NaN', ctx)).toBe(false)
    expect(validator.validate('100', ctx)).toBe(true)
    expect(validator.validate('-100', ctx)).toBe(true)
    expect(validator.validate('100.23', ctx)).toBe(true)
    expect(validator.validate('-100.23', ctx)).toBe(true)
    expect(validator.validate('1.200.23', ctx)).toBe(true)
    expect(validator.validate('-1.200.23', ctx)).toBe(true)
    validator.min = 10
    validator.max = 20
    expect(validator.validate('10', ctx)).toBe(true)
    expect(validator.validate('15', ctx)).toBe(true)
    expect(validator.validate('20', ctx)).toBe(true)
    expect(validator.validate('9', ctx)).toBe(false)
    expect(validator.validate('21', ctx)).toBe(false)
  })

  test('serialization', () => {
    const validator = new NumericValidator()

    validator.min = 10
    validator.max = 30
    const obj = validator.save()
    const read = new NumericValidator()
    read.read(obj)
    expect(read).toEqual(validator)
  })
})
