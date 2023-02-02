import { Answer, ExecutionContext, ScaleValidator, ValidationContext } from '..'

describe('testing ScaleValidator class', () => {
  test('validate', () => {
    const ctx = new ExecutionContext()
    const validator = new ScaleValidator()

    expect(validator.validate(ctx, new Answer(10)).valid).toBe(true)
    validator.decimals = 2
    expect(validator.validate(ctx, new Answer(0.5)).valid).toBe(false)
    validator.step = 0.5
    expect(validator.validate(ctx, new Answer(1.5)).valid).toBe(true)
    expect(validator.validate(ctx, new Answer(10)).valid).toBe(true)
    expect(validator.validate(ctx, new Answer(0.3)).valid).toBe(false)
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
