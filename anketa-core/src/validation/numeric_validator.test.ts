import { Answer, Catalog, ExecutionContext, NumericValidator, ValidationContext } from '..'

describe('testing NumericValidator class', () => {
  test('constructor', () => {
    const validator = new NumericValidator()
    expect(() => { validator.decimals = -1 }).toThrow()
  })

  test('validate', () => {
    const ctx = new ExecutionContext(Catalog.default)
    const validator = new NumericValidator()

    expect(validator.validate(ctx, new Answer(Number.NaN)).valid).toBe(false)
    expect(validator.validate(ctx, new Answer(100)).valid).toBe(true)
    expect(validator.validate(ctx, new Answer(-100)).valid).toBe(true)
    expect(validator.validate(ctx, new Answer(100.23)).valid).toBe(true)
    expect(validator.validate(ctx, new Answer(-100.23)).valid).toBe(true)
    expect(validator.validate(ctx, new Answer(1200.23)).valid).toBe(true)
    expect(validator.validate(ctx, new Answer(-1200.23)).valid).toBe(true)
    validator.min = 10
    validator.max = 20
    expect(validator.validate(ctx, new Answer(10)).valid).toBe(true)
    expect(validator.validate(ctx, new Answer(15)).valid).toBe(true)
    expect(validator.validate(ctx, new Answer(20)).valid).toBe(true)
    expect(validator.validate(ctx, new Answer(9)).valid).toBe(false)
    expect(validator.validate(ctx, new Answer(21)).valid).toBe(false)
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
