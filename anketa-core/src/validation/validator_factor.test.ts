import { TextValidator, NumericValidator, ScaleValidator } from "../"
import { validatorFromAny } from "./validator_factory"

describe('testing ValidatorFactory ', () => {
  test('serialize NumericValidator', () => {
    let validator = new NumericValidator()
    validator.min = 10
    validator.max = 20
    // roundtrip serialization
    let ser = validator.save()
    let read = validatorFromAny(ser)
    // should be same as source
    expect(read).toMatchObject(validator)
  });

  test('serialize TextValidator', () => {
    let validator = new TextValidator()
    validator.pattern = '.*'
    validator.max_length = 10
    validator.min_length = 2
    validator.multi_line = true
    // roundtrip serialization
    let ser = validator.save()
    let read = validatorFromAny(ser)
    // should be same as source
    expect(read).toMatchObject(validator)
  })

  test('serialize ScaleValidator', () => {
    let validator = new ScaleValidator()
    validator.max = 10
    validator.max = 2
    validator.step = 0.5
    validator.decimals = 2
    // roundtrip serialization
    let ser = validator.save()
    let read = validatorFromAny(ser)
    // should be same as source
    expect(read).toMatchObject(validator)
  })
})
