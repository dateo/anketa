import { QuestionType } from './base';
import { type I18nContext, readOptions, saveOptions, type Options, type TextMessage } from './i18n';
import { QuestionObject } from './question_object';
import { type ExecutionContext } from './runtime';
import { OptionsValidator } from './validation';

export class MultiSelectOptionsQuestion extends QuestionObject<string[]> {
  private _options: Options;

  constructor(id: string, title: TextMessage, options: Options, type?: QuestionType) {
    super(id, type ?? QuestionType.MultiSelectOptions, title);
    this._options = options;
    this._validator = MultiSelectOptionsQuestion.createValidator(this._options);
  }

  private static createValidator(options: Options): OptionsValidator {
    const v = new OptionsValidator(options);
    v.multipleChoice = true;
    return v;
  }

  // Option keys used an em dash ('ceo—chief_executive_officer') until 2025;
  // answers stored with the old keys are mapped to the current ones on load.
  public migrateStoredValue(value: unknown): unknown {
    const fix = (v: unknown): unknown => (typeof v === 'string' ? v.replace(/\u2014/g, '-') : v);
    return Array.isArray(value) ? value.map(fix) : fix(value);
  }

  public read(o: any): this {
    super.read(o);
    if (Object.prototype.hasOwnProperty.call(o, 'options')) {
      this._options = readOptions(o.options, this.path);
    }
    if (this._options !== undefined) {
      this._validator = MultiSelectOptionsQuestion.createValidator(this._options);
    }
    return this;
  }

  public save(): any {
    let result = super.save();
    result = {
      ...result,
      ...{
        options: saveOptions(this._options),
      },
    };
    return result;
  }

  public get optionsValidator(): OptionsValidator {
    if (this.validator instanceof OptionsValidator) {
      return this.validator;
    }
    return new OptionsValidator(this._options);
  }

  /** The options of the question (its option list or inline map). */
  public getOptions(ctx: ExecutionContext): Map<string, TextMessage> {
    return ctx.getOptions(this._options);
  }

  public setSuggestOnly(val: boolean): void {
    if (this.validator instanceof OptionsValidator) {
      this.validator.suggestOnly = val;
    }
  }

  public setFactValues(values: string[], i18nContext?: I18nContext, timestamp?: number): void {
    this.setFactValue([...values], i18nContext, timestamp);
  }
}
