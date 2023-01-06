import { NumericValidator, ValidationContext } from '..'

describe('testing NumericValidator class', () => {
  test('constructor', () => {
    const validator = new NumericValidator()
    expect(() => { validator.decimals = -1 }).toThrow()
  })

  test('validate', () => {
    const ctx = new ValidationContext()
    const validator = new NumericValidator()

    expect(validator.validate(ctx.setAnswerValue(Number.NaN))).toBe(false)
    expect(validator.validate(ctx.setAnswerValue(100))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue(-100))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue(100.23))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue(-100.23))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue(1200.23))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue(-1200.23))).toBe(true)
    validator.min = 10
    validator.max = 20
    expect(validator.validate(ctx.setAnswerValue(10))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue(15))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue(20))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue(9))).toBe(false)
    expect(validator.validate(ctx.setAnswerValue(21))).toBe(false)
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
