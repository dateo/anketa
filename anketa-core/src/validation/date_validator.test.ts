import { Fact } from '../base/fact';
import { DefaultCatalog } from '../default_catalog';
import { I18nContext } from '../i18n/message_context';
import { ExecutionContext } from '../runtime/execution_context';
import { DateValidator } from './date_validator';

describe('testing DateValidator class', () => {
  test('constructor', () => {
    expect(() => new DateValidator()).not.toThrow();
  });

  test('validate', () => {
    const ctx = new ExecutionContext(DefaultCatalog.instance);
    const validator = new DateValidator();

    expect(validator.validate(ctx, new Fact(new Date(2020, 1, 1))).valid).toBe(true);
    expect(validator.validate(ctx, new Fact('12/31/2020')).valid).toBe(true);
    validator.min = new Date(1972, 12, 27);
    validator.max = new Date(2023, 2, 22);
    expect(validator.validate(ctx, new Fact(new Date(2020, 1, 1))).valid).toBe(true);
    expect(validator.validate(ctx, new Fact(new Date(2030, 1, 1))).valid).toBe(false);

    ctx.i18nContext = new I18nContext(new Intl.Locale('de-DE'));

    expect(validator.validate(ctx, new Fact(new Date(2020, 1, 1))).valid).toBe(true);
    expect(validator.validate(ctx, new Fact('31.12.2020')).valid).toBe(true);
    validator.min = new Date(1972, 12, 27);
    validator.max = new Date(2023, 2, 22);
    expect(validator.validate(ctx, new Fact(new Date(2020, 1, 1))).valid).toBe(true);
    expect(validator.validate(ctx, new Fact(new Date(2030, 1, 1))).valid).toBe(false);
  });

  test('serialization', () => {
    const validator = new DateValidator();

    validator.min = new Date(1972, 12, 27);
    validator.max = new Date(2023, 2, 22);
    const obj = validator.save();
    const read = new DateValidator();
    read.read(obj);
    expect(read).toEqual(validator);
  });
});
