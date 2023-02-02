import { TextValidator, ValidationContext, TextValidatorType, ExecutionContext, Answer, Catalog } from '..'

describe('testing TextValidator class', () => {
  test('pattern', () => {
    const validator = new TextValidator()
    expect(() => { validator.pattern = '((...)' }).toThrow()
    validator.pattern = '^.*$'
    expect(validator.pattern?.source).toBe('^.*$')
  })

  test('validate', () => {
    const ctx = new ExecutionContext(Catalog.default)
    const validator = new TextValidator()
    expect(validator.validate(ctx, new Answer('any text ist valid 123?!aüöä')).valid).toBe(true)
    validator.pattern = '^test$'
    expect(validator.validate(ctx, new Answer('fail')).valid).toBe(false)
    expect(validator.validate(ctx, new Answer('test')).valid).toBe(true)
    validator.max_length = 2
    expect(validator.validate(ctx, new Answer('test')).valid).toBe(false)
    validator.pattern = '.*'
    validator.max_length = 10
    validator.min_length = 2
    expect(validator.validate(ctx, new Answer(1)).valid).toBe(false)
    expect(validator.validate(ctx, new Answer(1234567890123)).valid).toBe(false)

    validator.pattern = undefined
    validator.min_length = 1
    validator.max_length = 100
    expect(validator.validate(ctx, new Answer('line1\nline2')).valid).toBe(false)
    validator.multi_line = true
    expect(validator.validate(ctx, new Answer('line1\nline2')).valid).toBe(true)
  })

  test('validate name', () => {
    const ctx = new ExecutionContext(Catalog.default)
    const validator = new TextValidator(TextValidatorType.Name)
    expect(validator.validate(ctx, new Answer('Arno Nühm')).valid).toBe(true)
    expect(validator.validate(ctx, new Answer('Arno von Nühm')).valid).toBe(true)
    expect(validator.validate(ctx, new Answer('Arnó')).valid).toBe(true)
    expect(validator.validate(ctx, new Answer('FranK')).valid).toBe(true)

    expect(validator.validate(ctx, new Answer(' Frank')).valid).toBe(false)
    expect(validator.validate(ctx, new Answer('#Frank')).valid).toBe(false)
    expect(validator.validate(ctx, new Answer('Fra!nk')).valid).toBe(false)
    expect(validator.validate(ctx, new Answer('')).valid).toBe(false)
  })
  test('validate email', () => {
    const ctx = new ExecutionContext(Catalog.default)
    const validator = new TextValidator(TextValidatorType.EMail)
    expect(validator.validate(ctx, new Answer('arno@nuhem.com')).valid).toBe(true)
    expect(validator.validate(ctx, new Answer('me@te.st')).valid).toBe(true)
    expect(validator.validate(ctx, new Answer('test+mail@some.other')).valid).toBe(true)

    expect(validator.validate(ctx, new Answer('arno@test')).valid).toBe(false)
    expect(validator.validate(ctx, new Answer('@test.at')).valid).toBe(false)
    expect(validator.validate(ctx, new Answer('öäü@b.c')).valid).toBe(false)
  })

  test('serialization', () => {
    const validator = new TextValidator()
    validator.pattern = '^test$'
    validator.multi_line = true
    validator.min_length = 10
    validator.max_length = 30
    const obj = validator.save()
    const read = new TextValidator()
    read.read(obj)
    expect(read).toEqual(validator)
  })
  test('subType name serialization', () => {
    const validator = new TextValidator(TextValidatorType.Name)
    const obj = validator.save()
    const read = new TextValidator()
    read.read(obj)
    expect(read).toEqual(validator)
  })
  test('subType email serialization', () => {
    const validator = new TextValidator(TextValidatorType.EMail)
    const obj = validator.save()
    const read = new TextValidator()
    read.read(obj)
    expect(read).toEqual(validator)
  })
})
