import { evaluate, formulaDependencies, parse } from './parser';

describe('formula dependencies', () => {
  test.each([
    ['index.a.value > 0', ['index.a.value']],
    [
      'now.getFullYear() - personal.birthday.value.getFullYear()',
      ['now', 'personal.birthday.value'],
    ],
    ['a.value.includes(1)', ['a.value']],
    ['s.value.length > 1', ['s.value.length']],
    ['a.b[x.y]', ['a.b', 'x.y']],
    ['x', []],
    ['a["x-y"].value', ['a.x-y.value']],
    ['a[\'2\'].b["c"].includes(1)', ['a.2.b.c']],
    ['a["b.c"].value + a[""].v + a[1].v', []],
  ])('%s', (formula, deps) => {
    expect(formulaDependencies(parse(formula))).toEqual(deps);
  });

  test('a computed access with a string literal reads the member', () => {
    expect(evaluate(parse('a["x-y"].value'), { a: { 'x-y': { value: 3 } } })).toBe(3);
  });
});

describe('formula syntax', () => {
  test.each([
    'x ?? 1',
    '2 ** 3',
    'a in b',
    'typeof a',
    'typeof(a)',
    'new Date()',
    'void 0',
    'delete a.b',
    'in',
    '(a, b)',
    '(a b)',
    'a b',
    'a; b',
    'a, b',
    'f(a b)',
    '[1 2]',
    '@now',
    'x@y',
    '',
    '"\\1"',
    '"\\00"',
    '"\\x4"',
    '"\\u004"',
    '"\\u{}"',
    '"\\u{110000}"',
    '"\\uD83D"',
  ])('%j is a syntax error', (formula) => {
    expect(() => parse(formula)).toThrow();
  });

  test.each([
    ['"\\x41\\u{42}\\u0043\\0\\q\\\'\\\\"', "ABC\0q'\\"],
    ['"\\uD83D\\uDE00" + "\\u{1F600}"', '😀😀'],
    ["'a\\\nb'", 'ab'],
    ['"abc".length', 3],
    ['in.x', 1],
    ['a ? b : c', 'b'],
    ['f(1, 2)', undefined],
  ])('%j evaluates to %j', (formula, value) => {
    expect(evaluate(parse(formula), { in: { x: 1 }, a: true, b: 'b', c: 'c' })).toEqual(value);
  });
});
