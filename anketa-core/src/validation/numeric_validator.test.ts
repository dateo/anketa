import { Fact } from '../base/fact';
import { DefaultCatalog } from '../default_catalog';
import { ExecutionContext } from '../runtime/execution_context';
import { NumericValidator } from './numeric_validator';

describe('testing NumericValidator class', () => {
  test('constructor', () => {
    const validator = new NumericValidator();
    expect(() => {
      validator.decimals = -1;
    }).toThrow();
  });

  test('validate', () => {
    const ctx = new ExecutionContext(DefaultCatalog.instance);
    const validator = new NumericValidator();

    expect(validator.validate(ctx, new Fact(Number.NaN)).valid).toBe(false);
    expect(validator.validate(ctx, new Fact(100)).valid).toBe(true);
    expect(validator.validate(ctx, new Fact(-100)).valid).toBe(true);
    expect(validator.validate(ctx, new Fact(100.23)).valid).toBe(true);
    expect(validator.validate(ctx, new Fact(-100.23)).valid).toBe(true);
    expect(validator.validate(ctx, new Fact(1200.23)).valid).toBe(true);
    expect(validator.validate(ctx, new Fact(-1200.23)).valid).toBe(true);
    validator.min = 10;
    validator.max = 20;
    expect(validator.validate(ctx, new Fact(10)).valid).toBe(true);
    expect(validator.validate(ctx, new Fact(15)).valid).toBe(true);
    expect(validator.validate(ctx, new Fact(20)).valid).toBe(true);
    expect(validator.validate(ctx, new Fact(9)).valid).toBe(false);
    expect(validator.validate(ctx, new Fact(21)).valid).toBe(false);
  });

  test('serialization', () => {
    const validator = new NumericValidator();

    validator.min = 10;
    validator.max = 30;
    const obj = validator.save();
    const read = new NumericValidator();
    read.read(obj);
    expect(read).toEqual(validator);
  });
});
