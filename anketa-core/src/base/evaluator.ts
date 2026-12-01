import type jsep from 'jsep';
import { formulaDependencies, parse } from '../runtime/parser';
import { type ComplexType } from './complex';
import { PATH_SEPARATOR } from './const';
import { type Fact } from './fact';
import { type Serializable } from './serializable';

export type EvaluatorBaseValue =
  boolean | string | number | Date | ComplexType | number[] | string[];
export type EvaluatorValue = EvaluatorBaseValue | EvaluatorBaseValue[] | undefined;

export type getter<T extends EvaluatorValue> = () => T | undefined;
export type setter = (newVal: EvaluatorValue) => void;

export class Evaluator<T extends EvaluatorValue> implements Serializable {
  // https://github.com/EricSmekens/jsep
  private _formula!: string;
  dependencies!: string[];
  readonly isEvaluator: boolean = true;
  _result: EvaluatorValue;
  _previousResult?: T;
  script!: jsep.Expression;
  readonly getter: getter<T>;
  readonly setter: setter;

  constructor(formula: string, getter: getter<T>, setter: setter) {
    formula = formula.trim();
    if (formula === '') {
      throw new Error('formula must not be empty');
    }
    this.getter = getter;
    this.setter = setter;
    this.formula = formula;
  }

  isEvaluatorValue(val: any): boolean {
    if (val === undefined) {
      return true;
    }
    if (['number', 'boolean', 'string'].includes(typeof val) || val instanceof Date) {
      return true;
    }
    return false;
  }

  asEvaluatorValue(val: any): EvaluatorValue {
    if (val === undefined) {
      return undefined;
    }
    if (['number', 'boolean', 'string'].includes(typeof val) || val instanceof Date) {
      return val;
    }
    return undefined;
  }

  public set formula(formula: string) {
    // Formulas come from catalogs, so they are never run as JavaScript: they
    // are parsed with jsep and interpreted (runtime/parser.ts) in Node and in
    // the browser alike. (Node used vm2, which is abandoned and escapable.)
    this.script = parse(formula);
    this.dependencies = formulaDependencies(this.script);
    this._formula = formula;
  }

  public get formula(): string {
    return this._formula;
  }

  public read(o: any): this {
    // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
    o = `${o}`;
    if (o.length > 1 && o[0] === '{' && o[o.length - 1] === '}') {
      o = o.substring(1, o.length - 1);
    }
    this.formula = o.trim();
    return this;
  }

  public save(): any {
    return '{' + this.formula + '}';
  }

  public toString(): string {
    if (this._result === undefined) {
      return this.formula || '';
    }
    switch (typeof this._result) {
      case 'string':
        return this._result;
      case 'boolean':
        return this._result ? 'true' : 'false';
      case 'number':
        return this._result.toString();
    }
    if (this._result instanceof Date) {
      return this._result.toISOString();
    }
    return this.formula || '';
  }
}

export class PropertyEvaluator<T extends EvaluatorValue> extends Evaluator<T> {
  constructor(formula: string, object: any, propertyName: string) {
    const getter = (): T | undefined => {
      // the current value (this returned whether the property exists)
      return object[propertyName] as T | undefined;
    };
    const setter = (newVal: EvaluatorValue): void => {
      object[propertyName] = newVal;
    };
    super(formula, getter, setter);
  }
}

export class FactEvaluator<T extends EvaluatorValue> extends Evaluator<T> {
  constructor(formula: string, fact: Fact<T>) {
    const getter = (): T => {
      if (this.isEvaluatorValue(fact.raw)) {
        return this.asEvaluatorValue(fact.raw) as T;
      }
      throw new Error('Evaluator holds incompatible type');
    };
    const setter = (newVal: EvaluatorValue): void => {
      if (this.isEvaluatorValue(newVal)) {
        fact.raw = this.asEvaluatorValue(newVal);
      } else {
        console.debug('NON-SETTER', newVal, fact.raw, typeof newVal);
      }
    };
    super(formula, getter, setter);
  }
}
