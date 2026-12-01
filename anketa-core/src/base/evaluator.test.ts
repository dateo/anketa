/* eslint-disable @typescript-eslint/no-unused-vars */
import { Evaluator, PropertyEvaluator } from './evaluator';

describe('testing Evaluator class ', () => {
  test('empty formula should be rejected', () => {
    expect(() => {
      const test = new Evaluator<any>(
        '',
        () => {
          return undefined;
        },
        (newVal: any) => {}
      );
    }).toThrow();
  });

  test('to string ', () => {
    const x = {
      n: 0,
      b: false,
    };

    const deps = (formula: string, prop = 'n'): string[] =>
      new PropertyEvaluator(formula, x, prop).dependencies.sort();
    expect(deps('x.y.z === a.b.c.d.e.f')).toEqual(['a.b.c.d.e.f', 'x.y.z']);
    expect(deps('a.b.c.d.e.f === undefined')).toEqual(['a.b.c.d.e.f']);
    expect(deps('undefined === a.b.c.d.e.f')).toEqual(['a.b.c.d.e.f']);
    // a called method is not a dependency, the object it is called on is
    expect(deps('a.b.c.d.e.f.call() === undefined')).toEqual(['a.b.c.d.e.f']);
    expect(deps('x.y.z() === a.b.c.d.e.f()')).toEqual(['a.b.c.d.e', 'x.y']);
    expect(deps('q.value > 0 ? r.value : s.t.value')).toEqual(['q.value', 'r.value', 's.t.value']);
    expect(deps('true', 'b')).toEqual([]);
  });
});
