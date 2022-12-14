import { ScaleValidator, ValidationContext } from '..'

describe('testing ScaleValidator class', () => {

  test('validate', () => {
    const ctx = new ValidationContext()
    const validator = new ScaleValidator()

    expect(validator.validate('10', ctx)).toBe(true)
    validator.decimals = 2
    expect(validator.validate('0.5', ctx)).toBe(false)
    validator.step = 0.5
    expect(validator.validate('1.5', ctx)).toBe(true)
    expect(validator.validate('10', ctx)).toBe(true)
    expect(validator.validate('0.3', ctx)).toBe(false)
  })

  test('serialization', () => {
    const validator = new ScaleValidator()

    validator.min = 9
    validator.max = 30
    validator.step = 3
    const obj = validator.save()
    const read = new ScaleValidator()
    read.read(obj)
    expect(read).toEqual(validator)
  })
})
