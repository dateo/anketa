import { QuestionType } from './base';
import { type TextMessage } from './i18n';
import { NumericQuestion } from './numeric_question';
import { type NumericValidator, ScaleValidator } from './validation';

export class ScaleQuestion extends NumericQuestion {
  step: number = 1;

  constructor(id: string, title: TextMessage, validator?: NumericValidator) {
    super(id, title);
    this.questionType = QuestionType.Scale;
    if (validator !== undefined) {
      this._validator = validator;
    }
  }

  /** Without its own validator a Scale question uses a Scale validator 0..100, integer, with the question's step. */
  protected defaultValidator(): ScaleValidator {
    const v = new ScaleValidator(0, 100, 0);
    v.step = this.step;
    return v;
  }

  public read(o: any): this {
    super.read(o);
    if (Object.prototype.hasOwnProperty.call(o, 'step')) {
      this.step = o.step;
    } else {
      this.step = 1;
    }
    return this;
  }

  public save(): any {
    const result = super.save();
    if (this.step !== 1) {
      result.step = this.step;
    }
    return result;
  }

  public get validator(): NumericValidator {
    return (this._validator as NumericValidator | undefined) ?? this.defaultValidator();
  }

  public set validator(validator: NumericValidator) {
    this._validator = validator;
  }

  public get min(): number {
    return this.validator.min;
  }

  public get max(): number {
    return this.validator.max;
  }

  public get decimals(): number {
    return this.validator.decimals;
  }
}
