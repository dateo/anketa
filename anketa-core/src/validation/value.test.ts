import { parseNumber, validationText, validationValues } from './value';

describe('validation values', () => {
  test.each([
    [undefined, ''],
    [1000, '1000'],
    [1234567.891, '1234567.891'],
    [1e21, '1e+21'],
    [NaN, 'NaN'],
    [false, 'false'],
    ['options.yes_no.yes', 'options.yes_no.yes'],
    [new Date('2024-05-01T00:00:00Z'), '2024-05-01T00:00:00.000Z'],
    [['a', 1000], 'a, 1000'],
  ])('validationText(%j) is %j', (raw, text) => {
    expect(validationText(raw)).toBe(text);
  });

  test('validationValues', () => {
    expect(validationValues([1, 'b'])).toEqual(['1', 'b']);
    expect(validationValues(1000)).toEqual(['1000']);
    expect(validationValues(undefined)).toEqual(['']);
  });

  test.each([
    ['1', 1],
    [' -2.5 ', -2.5],
    ['+3', 3],
    ['5.', 5],
    ['.5', 0.5],
    ['1e3', 1000],
    ['1E-1', 0.1],
  ])('parseNumber(%j) is %j', (text, n) => {
    expect(parseNumber(text)).toBe(n);
  });

  test.each([
    '',
    ' ',
    '3x',
    '1,5',
    '0x10',
    '0b1',
    'Infinity',
    '-Infinity',
    'NaN',
    '1e999',
    '.',
    'e3',
    '1e',
    '1_000',
  ])('parseNumber(%j) is NaN', (text) => {
    expect(parseNumber(text)).toBeNaN();
  });
});
