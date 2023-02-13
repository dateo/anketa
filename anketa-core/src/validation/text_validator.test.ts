import { TextValidator, ValidationContext, TextValidatorType, ExecutionContext, Fact, Catalog } from '..'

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
    expect(validator.validate(ctx, new Fact('any text ist valid 123?!aüöä')).valid).toBe(true)
    validator.pattern = '^test$'
    expect(validator.validate(ctx, new Fact('fail')).valid).toBe(false)
    expect(validator.validate(ctx, new Fact('test')).valid).toBe(true)
    validator.max_length = 2
    expect(validator.validate(ctx, new Fact('test')).valid).toBe(false)
    validator.pattern = '.*'
    validator.max_length = 10
    validator.min_length = 2
    expect(validator.validate(ctx, new Fact(1)).valid).toBe(false)
    expect(validator.validate(ctx, new Fact(1234567890123)).valid).toBe(false)

    validator.pattern = undefined
    validator.min_length = 1
    validator.max_length = 100
    expect(validator.validate(ctx, new Fact('line1\nline2')).valid).toBe(false)
    validator.multi_line = true
    expect(validator.validate(ctx, new Fact('line1\nline2')).valid).toBe(true)
  })

  test('validate name', () => {
    const ctx = new ExecutionContext(Catalog.default)
    const validator = new TextValidator(TextValidatorType.Name)
    expect(validator.validate(ctx, new Fact('Arno Nühm')).valid).toBe(true)
    expect(validator.validate(ctx, new Fact('Arno von Nühm')).valid).toBe(true)
    expect(validator.validate(ctx, new Fact('Arnó')).valid).toBe(true)
    expect(validator.validate(ctx, new Fact('FranK')).valid).toBe(true)

    expect(validator.validate(ctx, new Fact(' Frank')).valid).toBe(false)
    expect(validator.validate(ctx, new Fact('#Frank')).valid).toBe(false)
    expect(validator.validate(ctx, new Fact('Fra!nk')).valid).toBe(false)
    expect(validator.validate(ctx, new Fact('')).valid).toBe(false)
  })
  test('validate email', () => {
    const ctx = new ExecutionContext(Catalog.default)
    const validator = new TextValidator(TextValidatorType.EMail)
    expect(validator.validate(ctx, new Fact('arno@nuhem.com')).valid).toBe(true)
    expect(validator.validate(ctx, new Fact('me@te.st')).valid).toBe(true)
    expect(validator.validate(ctx, new Fact('test+mail@some.other')).valid).toBe(true)

    expect(validator.validate(ctx, new Fact('arno@test')).valid).toBe(false)
    expect(validator.validate(ctx, new Fact('@test.at')).valid).toBe(false)
    expect(validator.validate(ctx, new Fact('öäü@b.c')).valid).toBe(false)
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
