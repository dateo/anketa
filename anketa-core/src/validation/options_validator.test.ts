import { OptionsValidator,  I18nContext, ExecutionContext, Fact } from '..'

describe('testing OptionsValidator class', () => {
  test('constructor', () => {
    const validator = new OptionsValidator(OptionsValidator.options_yes_no)
    expect(validator.options).toBe(OptionsValidator.options_yes_no)
  })

  test('validate', () => {
    const ctx = new ExecutionContext()
    const validator = new OptionsValidator(OptionsValidator.options_yes_no)

    expect(validator.validate(ctx, new Fact('yes')).valid).toBe(true)
    expect(validator.validate(ctx, new Fact('no')).valid).toBe(true)
    expect(validator.validate(ctx, new Fact('Ja')).valid).toBe(false)
    expect(validator.validate(ctx, new Fact('gurke')).valid).toBe(false)

    ctx.i18nContext = new I18nContext(new Intl.Locale('de-DE'))
    expect(validator.validate(ctx, new Fact('Ja')).valid).toBe(false)
    expect(validator.validate(ctx, new Fact('Nein')).valid).toBe(false)
    expect(validator.validate(ctx, new Fact('gurke')).valid).toBe(false)
    expect(validator.validate(ctx, new Fact('yes')).valid).toBe(true)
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
