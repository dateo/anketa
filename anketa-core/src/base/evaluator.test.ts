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

    let test = new PropertyEvaluator('x.y.z === a.b.c.d.e.f', x, 'n');
    expect(test.dependencies.indexOf('x.y.z')).not.toEqual(-1);
    expect(test.dependencies.indexOf('a.b.c.d.e.f')).not.toEqual(-1);
    test = new PropertyEvaluator('a.b.c.d.e.f === undefined', x, 'n');
    test = new PropertyEvaluator('undefined === a.b.c.d.e.f', x, 'n');
    test = new PropertyEvaluator('a.b.c.d.e.f.call() === undefined', x, 'n');
    test = new PropertyEvaluator('undefined === a.b.c.d.e.f.call()', x, 'n');
    test = new PropertyEvaluator('x.y.z() === a.b.c.d.e.f()', x, 'n');
    test = new PropertyEvaluator('true', x, 'b');
  });
});
