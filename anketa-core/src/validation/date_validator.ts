import { type EvaluatorValue } from '../base/evaluator';
import { type Fact } from '../base/fact';
import { ValidatorType } from '../base/types';
import { MessageCollection, Translation } from '../i18n';
import { type ExecutionContext } from '../runtime/execution_context';
import { ValidationContext } from './context';
import { ValidationError } from './errors';
import { Validator } from './validator';
import { parseIsoDate } from './iso_date';

/** A min/max bound: an ISO 8601 date (UTC when it has no offset) or epoch milliseconds. */
function readBound(v: unknown): Date {
  if (typeof v === 'number') {
    return new Date(v);
  }
  return new Date(typeof v === 'string' ? (parseIsoDate(v) ?? NaN) : NaN);
}

export class DateValidator extends Validator {
  min?: Date;
  max?: Date;

  constructor(type?: ValidatorType) {
    super(type !== undefined ? type : ValidatorType.Date);
  }

  static readonly numeric_errors_to_low = 'default/validators/numeric/errors/to_short';
  static readonly numeric_errors_to_high = 'default/validators/numeric/errors/to_long';
  static readonly numeric_errors_nan = 'default/validators/numeric/errors/nan';
  static {
    MessageCollection.Global.setTranslations(DateValidator.numeric_errors_to_low, [
      new Translation('en', 'Value is to low'),
      new Translation('de', 'Eingabewert ist gering'),
    ]);
    MessageCollection.Global.setTranslations(DateValidator.numeric_errors_to_high, [
      new Translation('en', 'Value is to high'),
      new Translation('de', 'Eingabewert zu hoch'),
    ]);
    MessageCollection.Global.setTranslations(DateValidator.numeric_errors_nan, [
      new Translation('en', 'Value is not a number'),
      new Translation('de', 'Eingabe ist keien Zahl'),
    ]);
  }

  static readonly date_errors_invalid = 'default/validators/date/errors/invalid';
  static {
    MessageCollection.Global.setTranslations(DateValidator.date_errors_invalid, [
      new Translation('en', 'Not a valid date'),
      new Translation('de', 'Kein gültiges Datum'),
    ]);
  }

  /**
   * The time value of an answer: a valid Date, or a string that is an ISO
   * 8601 date (parseIsoDate, UTC); undefined for anything else.
   */
  public static timeValue(raw: unknown): number | undefined {
    if (raw instanceof Date) {
      const t = raw.getTime();
      return Number.isNaN(t) ? undefined : t;
    }
    if (typeof raw === 'string') {
      return parseIsoDate(raw);
    }
    return undefined;
  }

  public validate(ctx: ExecutionContext, fact: Fact<EvaluatorValue>): ValidationContext {
    const result = new ValidationContext(fact);
    const t = DateValidator.timeValue(fact.raw);
    if (t === undefined) {
      result.diagnostics.push(
        new ValidationError(DateValidator.date_errors_invalid, undefined, this)
      );
      return result;
    }
    // instants are compared; a bound that is no valid date is ignored
    if (this.min && t < this.min.getTime()) {
      result.diagnostics.push(
        new ValidationError(DateValidator.numeric_errors_to_low, undefined, this)
      );
    }
    if (this.max && t > this.max.getTime()) {
      result.diagnostics.push(
        new ValidationError(DateValidator.numeric_errors_to_high, undefined, this)
      );
    }
    return result;
  }

  public read(o: any): this {
    super.read(o);
    if (Object.prototype.hasOwnProperty.call(o, 'min')) {
      this.min = readBound(o.min);
    }
    if (Object.prototype.hasOwnProperty.call(o, 'max')) {
      this.max = readBound(o.max);
    }
    return this;
  }

  public save(): any {
    const result = super.save();
    if (this.min) {
      result.min = this.min.toJSON();
    }
    if (this.max) {
      result.max = this.max.toJSON();
    }
    return result;
  }
}
