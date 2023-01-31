import { OptionsValidator, OptionsValidatorType, ValidationContext, I18nContext } from '..'

describe('testing OptionsValidator class', () => {
  test('constructor', () => {
    const validator = new OptionsValidator(OptionsValidator.options_yes_no)
    expect(validator.options).toBe(OptionsValidator.options_yes_no)
  })

  test('validate', () => {
    const ctx = new ValidationContext()
    const validator = new OptionsValidator(OptionsValidator.options_yes_no)

    expect(validator.validate(ctx.setAnswerValue('yes'))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue('no'))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue('Ja'))).toBe(false)
    expect(validator.validate(ctx.setAnswerValue('gurke'))).toBe(false)

    ctx.i18nContext = new I18nContext(new Intl.Locale('de-DE'))
    expect(validator.validate(ctx.setAnswerValue('Ja'))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue('Nein'))).toBe(true)
    expect(validator.validate(ctx.setAnswerValue('gurke'))).toBe(false)
    expect(validator.validate(ctx.setAnswerValue('yes'))).toBe(false)
  })

  test('serialization', () => {
    const validator = new OptionsValidator(OptionsValidator.options_yes_no)
    const obj = validator.save()
    const read = new OptionsValidator('')
    read.read(obj)
    expect(read).toEqual(validator)
  })
  test('subtype serialization', () => {
    const validator = new OptionsValidator(OptionsValidator.options_yes_no)
    const obj = validator.save()
    const read = new OptionsValidator('')
    read.read(obj)
    expect(read).toEqual(validator)
  })
})
