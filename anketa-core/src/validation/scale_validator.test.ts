import { ScaleValidator, ValidationContext } from '..'

describe('testing ScaleValidator class', () => {

  test('validate', () => {
    const ctx = new ValidationContext()
    const validator = new ScaleValidator()

    expect(validator.validate(ctx.setAnswerValue(10))).toBe(true)
    validator.decimals = 2
    expect(validator.validate(ctx.setAnswerValue(0.5))).toBe(false)
    validator.step = 0.5
    expect(validator.validate(ctx.setAnswerValue(1.5))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue(10))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue(0.3))).toBe(false)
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
