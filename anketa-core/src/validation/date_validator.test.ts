import { Fact } from '../base/fact';
import { DefaultCatalog } from '../default_catalog';
import { ExecutionContext } from '../runtime/execution_context';
import { DateValidator } from './date_validator';
import { parseIsoDate } from './iso_date';

describe('testing DateValidator class', () => {
  test('constructor', () => {
    expect(() => new DateValidator()).not.toThrow();
  });

  test('validate', () => {
    const ctx = new ExecutionContext(DefaultCatalog.instance);
    const validator = new DateValidator();
    const codes = (raw: unknown): string[] =>
      validator.validate(ctx, new Fact(raw as any)).diagnostics.map((d) => String(d.summary));
    const invalid = ['default/validators/date/errors/invalid'];

    expect(codes(new Date(Date.UTC(2020, 1, 1)))).toEqual([]);
    expect(codes('2020-12-31')).toEqual([]);
    expect(codes('2020-12-31T23:00:00+02:00')).toEqual([]);
    // no locale formats, no garbage, no other types
    expect(codes('12/31/2020')).toEqual(invalid);
    expect(codes('31.12.2020')).toEqual(invalid);
    expect(codes('2020-02-30')).toEqual(invalid);
    expect(codes('not a date')).toEqual(invalid);
    expect(codes(new Date(NaN))).toEqual(invalid);
    expect(codes(20201231)).toEqual(invalid);

    validator.min = new Date(Date.UTC(1972, 11, 27));
    validator.max = new Date(Date.UTC(2023, 2, 22));
    expect(codes(new Date(Date.UTC(2020, 1, 1)))).toEqual([]);
    expect(codes(new Date(Date.UTC(2030, 1, 1)))).toEqual([
      'default/validators/numeric/errors/to_long',
    ]);
    expect(codes('1972-12-26T23:59:59.999Z')).toEqual([
      'default/validators/numeric/errors/to_short',
    ]);
    // instants: 2023-03-22T01:00+02:00 is 2023-03-21T23:00Z
    expect(codes('2023-03-22T01:00+02:00')).toEqual([]);
    expect(codes('2023-03-22T00:00:00.001Z')).toEqual([
      'default/validators/numeric/errors/to_long',
    ]);
  });

  test('min and max are read in UTC', () => {
    const validator = new DateValidator().read({ type: 'Date', min: '2024-01-01', max: 5 });
    expect(validator.min?.toISOString()).toBe('2024-01-01T00:00:00.000Z');
    expect(validator.max?.getTime()).toBe(5);
  });

  test.each([
    ['2024', '2024-01-01T00:00:00.000Z'],
    ['2024-05', '2024-05-01T00:00:00.000Z'],
    ['20240501', '2024-05-01T00:00:00.000Z'],
    ['2024-05-01T10:00', '2024-05-01T10:00:00.000Z'],
    ['2024-05-01 10:00:00,5', '2024-05-01T10:00:00.500Z'],
    ['2024-05-01T10:00:00+0130', '2024-05-01T08:30:00.000Z'],
    ['2024-05-01T24:00', '2024-05-02T00:00:00.000Z'],
    ['+002024-05-01', '2024-05-01T00:00:00.000Z'],
    ['0050-01-01', '0050-01-01T00:00:00.000Z'],
  ])('parseIsoDate(%j)', (s, iso) => {
    expect(new Date(parseIsoDate(s) as number).toISOString()).toBe(iso);
  });

  test.each([' 2024', '2024-1-1', '2024-13-01', '2024-W01', '2024-123', '202405T10', 'x', ''])(
    'parseIsoDate(%j) is undefined',
    (s) => {
      expect(parseIsoDate(s)).toBeUndefined();
    }
  );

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
