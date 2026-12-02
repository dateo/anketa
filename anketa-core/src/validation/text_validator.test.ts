import { TextValidatorType } from '../base';
import { Fact } from '../base/fact';
import { DefaultCatalog } from '../default_catalog';
import { ExecutionContext } from '../runtime/execution_context';
import { TextValidator } from './text_validator';

describe('testing TextValidator class', () => {
  test('pattern', () => {
    const validator = new TextValidator();
    expect(() => {
      validator.pattern = '((...)';
    }).toThrow();
    validator.pattern = '^.*$';
    expect(validator.pattern?.source).toBe('^.*$');
  });

  test('validate', () => {
    const ctx = new ExecutionContext(DefaultCatalog.instance);
    const validator = new TextValidator();
    expect(validator.validate(ctx, new Fact('any text ist valid 123?!aüöä')).valid).toBe(true);
    validator.pattern = '^test$';
    expect(validator.validate(ctx, new Fact('fail')).valid).toBe(false);
    expect(validator.validate(ctx, new Fact('test')).valid).toBe(true);
    validator.maxLength = 2;
    expect(validator.validate(ctx, new Fact('test')).valid).toBe(false);
    validator.pattern = '.*';
    validator.maxLength = 10;
    validator.minLength = 2;
    expect(validator.validate(ctx, new Fact(1)).valid).toBe(false);
    expect(validator.validate(ctx, new Fact(1234567890123)).valid).toBe(false);

    validator.pattern = undefined;
    validator.minLength = 1;
    validator.maxLength = 100;
    expect(validator.validate(ctx, new Fact('line1\nline2')).valid).toBe(false);
    expect(validator.validate(ctx, new Fact('line1\r\nline2')).valid).toBe(false);
    // Regression: commas and apostrophes are not line breaks.
    expect(validator.validate(ctx, new Fact('Musterstraße 1, 12345 Berlin')).valid).toBe(true);
    expect(validator.validate(ctx, new Fact("O'Brien")).valid).toBe(true);
    expect(validator.validate(ctx, new Fact('a@kunde.de,b@kunde.de')).valid).toBe(true);
    validator.multiLine = true;
    expect(validator.validate(ctx, new Fact('line1\nline2')).valid).toBe(true);
  });

  test('validate name', () => {
    const ctx = new ExecutionContext(DefaultCatalog.instance);
    const validator = new TextValidator(TextValidatorType.Name);
    expect(validator.validate(ctx, new Fact('Arno Nühm')).valid).toBe(true);
    expect(validator.validate(ctx, new Fact('Arno von Nühm')).valid).toBe(true);
    expect(validator.validate(ctx, new Fact('Arnó')).valid).toBe(true);
    expect(validator.validate(ctx, new Fact('FranK')).valid).toBe(true);

    expect(validator.validate(ctx, new Fact(' Frank')).valid).toBe(false);
    expect(validator.validate(ctx, new Fact('#Frank')).valid).toBe(false);
    expect(validator.validate(ctx, new Fact('Fra!nk')).valid).toBe(false);
    expect(validator.validate(ctx, new Fact('')).valid).toBe(false);
  });
  test('validate email', () => {
    const ctx = new ExecutionContext(DefaultCatalog.instance);
    const validator = new TextValidator(TextValidatorType.EMail);
    expect(validator.validate(ctx, new Fact('arno@nuhem.com')).valid).toBe(true);
    expect(validator.validate(ctx, new Fact('me@te.st')).valid).toBe(true);
    expect(validator.validate(ctx, new Fact('test+mail@some.other')).valid).toBe(true);

    expect(validator.validate(ctx, new Fact('arno@test')).valid).toBe(false);
    expect(validator.validate(ctx, new Fact('@test.at')).valid).toBe(false);
    expect(validator.validate(ctx, new Fact('öäü@b.c')).valid).toBe(false);
  });

  test('serialization', () => {
    const validator = new TextValidator();
    validator.pattern = '^test$';
    validator.multiLine = true;
    validator.minLength = 10;
    validator.maxLength = 30;
    const obj = validator.save();
    const read = new TextValidator();
    read.read(obj);
    expect(read).toEqual(validator);
  });
  test('subType name serialization', () => {
    const validator = new TextValidator(TextValidatorType.Name);
    const obj = validator.save();
    const read = new TextValidator();
    read.read(obj);
    expect(read).toEqual(validator);
  });
  test('subType email serialization', () => {
    const validator = new TextValidator(TextValidatorType.EMail);
    const obj = validator.save();
    const read = new TextValidator();
    read.read(obj);
    expect(read).toEqual(validator);
  });

  test('settings that differ from the subtype are saved and restored', () => {
    const read = (o: object): TextValidator => new TextValidator().read({ type: 'Text', ...o });
    const v = read({ subType: 'Name', minLength: 0, maxLength: 5, multiLine: true, pattern: '^A' });
    expect(v.save()).toEqual({
      type: 'Text',
      subType: 'Name',
      pattern: '^A',
      minLength: 0,
      maxLength: 5,
      multiLine: true,
    });
    expect(read(v.save())).toEqual(v);
    // the subtype's own settings are not written
    expect(read({ subType: 'Name', minLength: 2, maxLength: 30 }).save()).toEqual({
      type: 'Text',
      subType: 'Name',
    });
    // a removed pattern is written as ''
    const noPattern = read({ subType: 'VLAN', pattern: '' });
    expect(noPattern.save()).toEqual({ type: 'Text', subType: 'VLAN', pattern: '' });
    expect(read(noPattern.save()).pattern).toBeUndefined();
  });
});
