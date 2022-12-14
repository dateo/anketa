import { OptionsValidator, OptionsValidatorType, ValidationContext, I18nContext } from '..'

describe('testing OptionsValidator class', () => {
  test('constructor', () => {
    let validator = new OptionsValidator()
    expect(() => { validator.subType = 1000 as OptionsValidatorType }).toThrow()
    validator = new OptionsValidator(OptionsValidatorType.YesNo)
    expect(validator.options).toBe(OptionsValidator.options_yes_no)
  })

  test('validate', () => {
    let ctx = new ValidationContext()
    const validator = new OptionsValidator(OptionsValidatorType.YesNo)

    expect(validator.validate('yes', ctx)).toBe(true)
    expect(validator.validate('no', ctx)).toBe(true)
    expect(validator.validate('Ja', ctx)).toBe(false)
    expect(validator.validate('gurke', ctx)).toBe(false)

    ctx.i18nContext = new I18nContext( new Intl.Locale('de-DE'))
    expect(validator.validate('Ja', ctx)).toBe(true)
    expect(validator.validate('Nein', ctx)).toBe(true)
    expect(validator.validate('gurke', ctx)).toBe(false)
    expect(validator.validate('yes', ctx)).toBe(false)
  })

  test('serialization', () => {
    const validator = new OptionsValidator()
    const obj = validator.save()
    const read = new OptionsValidator()
    console.log(read)
    expect(read).toEqual(validator)
  })
  test('subtype serialization', () => {
    const validator = new OptionsValidator(OptionsValidatorType.YesNo)
    const obj = validator.save()
    const read = new OptionsValidator()
    read.read(obj)
    expect(read).toEqual(validator)
  })
})
