import { TextValidator, ValidationContext } from '..'
import { TextValidatorType } from '../types'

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
    expect(validator.validate('any text ist valid 123?!aüöä', ctx)).toBe(true)
    validator.pattern = '^test$'
    expect(validator.validate('fail', ctx)).toBe(false)
    expect(validator.validate('test', ctx)).toBe(true)
    validator.max_length = 2
    expect(validator.validate('test', ctx)).toBe(false)
    validator.pattern = '.*'
    validator.max_length = 10
    validator.min_length = 2
    expect(validator.validate('1', ctx)).toBe(false)
    expect(validator.validate('1234567890123', ctx)).toBe(false)

    validator.pattern = undefined
    validator.min_length = 1
    validator.max_length = 100
    expect(validator.validate('line1\nline2', ctx)).toBe(false)
    validator.multi_line = true
    expect(validator.validate('line1\nline2', ctx)).toBe(true)
  })

  test('validate name', () => {
    const ctx = new ValidationContext()
    let validator = new TextValidator(TextValidatorType.Name)
    expect(validator.validate('Arno Nühm', ctx)).toBe(true)
    expect(validator.validate('Arno von Nühm', ctx)).toBe(true)
    expect(validator.validate('Arnó', ctx)).toBe(true)
    expect(validator.validate('FranK', ctx)).toBe(true)

    expect(validator.validate(' Frank', ctx)).toBe(false)
    expect(validator.validate('#Frank', ctx)).toBe(false)
    expect(validator.validate('Fra!nk', ctx)).toBe(false)
    expect(validator.validate('', ctx)).toBe(false)
  });
  test('validate email', () => {
    const ctx = new ValidationContext()
    let validator = new TextValidator(TextValidatorType.EMail)
    expect(validator.validate('arno@nuhem.com', ctx)).toBe(true)
    expect(validator.validate('me@te.st', ctx)).toBe(true)
    expect(validator.validate('test+mail@some.other', ctx)).toBe(true)

    expect(validator.validate('arno@test', ctx)).toBe(false)
    expect(validator.validate('@test.at', ctx)).toBe(false)
    expect(validator.validate('öäü@b.c', ctx)).toBe(false)
  });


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
