import { MarkdownValidator } from './markdown_validator';
import { NumericValidator } from './numeric_validator';
import { ScaleValidator } from './scale_validator';
import { TextValidator } from './text_validator';
import { validatorFromAny } from './validator_factory';

describe('testing ValidatorFactory ', () => {
  test('serialize NumericValidator', () => {
    const validator = new NumericValidator();
    validator.min = 10;
    validator.max = 20;
    // roundtrip serialization
    const ser = validator.save();
    const read = validatorFromAny(ser);
    // should be same as source
    expect(read).toMatchObject(validator);
  });

  test('serialize TextValidator', () => {
    const validator = new TextValidator();
    validator.pattern = '.*';
    validator.maxLength = 10;
    validator.minLength = 2;
    validator.multiLine = true;
    // roundtrip serialization
    const ser = validator.save();
    const read = validatorFromAny(ser);
    // should be same as source
    expect(read).toMatchObject(validator);
  });

  test('serialize ScaleValidator', () => {
    const validator = new ScaleValidator();
    validator.max = 10;
    validator.min = 2;
    validator.step = 0.5;
    validator.decimals = 2;
    // roundtrip serialization
    const ser = validator.save();
    const read = validatorFromAny(ser);
    // should be same as source
    expect(read).toMatchObject(validator);
  });

  test('serialize MarkdownValidator', () => {
    const validator = new MarkdownValidator();
    validator.maxLength = 10;
    validator.minLength = 2;
    // roundtrip serialization
    const ser = validator.save();
    const read = validatorFromAny(ser);
    // should be same as source
    expect(read).toMatchObject(validator);
  });
});
