import { TextValidator, ValidationContext, TextValidatorType } from '..'

describe('testing TextValidator class', () => {
  test('pattern', () => {
    const validator = new TextValidator()
    expect(() => { validator.pattern = '((...)' }).toThrow()
    validator.pattern = '^.*$'
    expect(validator.pattern?.source).toBe('^.*$')
  })

  test('validate', () => {
    const ctx = new ValidationContext()
    const validator = new TextValidator()
    expect(validator.validate(ctx.setAnswerValue('any text ist valid 123?!aüöä'))).toBe(true)
    validator.pattern = '^test$'
    expect(validator.validate(ctx.setAnswerValue('fail'))).toBe(false)
    expect(validator.validate(ctx.setAnswerValue('test'))).toBe(true)
    validator.max_length = 2
    expect(validator.validate(ctx.setAnswerValue('test'))).toBe(false)
    validator.pattern = '.*'
    validator.max_length = 10
    validator.min_length = 2
    expect(validator.validate(ctx.setAnswerValue(1))).toBe(false)
    expect(validator.validate(ctx.setAnswerValue(1234567890123))).toBe(false)

    validator.pattern = undefined
    validator.min_length = 1
    validator.max_length = 100
    expect(validator.validate(ctx.setAnswerValue('line1\nline2'))).toBe(false)
    validator.multi_line = true
    expect(validator.validate(ctx.setAnswerValue('line1\nline2'))).toBe(true)
  })

  test('validate name', () => {
    const ctx = new ValidationContext()
    const validator = new TextValidator(TextValidatorType.Name)
    expect(validator.validate(ctx.setAnswerValue('Arno Nühm'))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue('Arno von Nühm'))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue('Arnó'))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue('FranK'))).toBe(true)

    expect(validator.validate(ctx.setAnswerValue(' Frank'))).toBe(false)
    expect(validator.validate(ctx.setAnswerValue('#Frank'))).toBe(false)
    expect(validator.validate(ctx.setAnswerValue('Fra!nk'))).toBe(false)
    expect(validator.validate(ctx.setAnswerValue(''))).toBe(false)
  })
  test('validate email', () => {
    const ctx = new ValidationContext()
    const validator = new TextValidator(TextValidatorType.EMail)
    expect(validator.validate(ctx.setAnswerValue('arno@nuhem.com'))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue('me@te.st'))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue('test+mail@some.other'))).toBe(true)

    expect(validator.validate(ctx.setAnswerValue('arno@test'))).toBe(false)
    expect(validator.validate(ctx.setAnswerValue('@test.at'))).toBe(false)
    expect(validator.validate(ctx.setAnswerValue('öäü@b.c'))).toBe(false)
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
