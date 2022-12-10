import { NumericValidator } from "./numeric_validator"
import { TextValidator } from "./text_validator"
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
})
