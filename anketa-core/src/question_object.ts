import {
  FactEvaluator,
  PropertyEvaluator,
  type Evaluator,
  type EvaluatorValue,
} from './base/evaluator';
import { Fact, type FactChangeEventSource, type onFactChangeCallback } from './base/fact';
import { ItemObject } from './base/item_object';
import { ChangeAction, ItemType, QuestionType, type Question } from './base/types';
import {
  MessageCollection,
  readTextMessage,
  saveTextMessage,
  Translation,
  type I18nContext,
  type TextMessage,
} from './i18n';
import { type ExecutionContext } from './runtime/execution_context';
import {
  DateValidator,
  NumericValidator,
  TextValidator,
  ValidationContext,
  ValidationError,
  validatorFromAny,
  type Validator,
} from './validation';

/**
 * Whether an answer is empty: undefined, null, a string that is empty after
 * trimming, or an empty list.
 */
export function isEmptyAnswer(raw: unknown): boolean {
  return (
    raw === undefined ||
    raw === null ||
    (typeof raw === 'string' && raw.trim() === '') ||
    (Array.isArray(raw) && raw.length === 0)
  );
}

export abstract class QuestionObject<T extends EvaluatorValue>
  extends ItemObject
  implements Question<T>, FactChangeEventSource<T>
{
  /** The validator of Open, Suggestions and Comment questions without one: Text/Generic. */
  static readonly DEFAULT_VALIDATOR = new TextValidator();
  /** The validator of Numeric questions without one. */
  static readonly DEFAULT_NUMERIC_VALIDATOR = new NumericValidator();
  /** The validator of Date questions without one. */
  static readonly DEFAULT_DATE_VALIDATOR = new DateValidator();
  /** The error of a visible, required question with an empty answer. */
  static readonly errors_required = 'default/validators/required';
  static {
    MessageCollection.Global.setTranslations(QuestionObject.errors_required, [
      new Translation('en', 'An answer is required'),
      new Translation('de', 'Eine Antwort ist erforderlich'),
    ]);
  }
  questionType: QuestionType;
  /** longer description additonally to the title */
  description?: TextMessage;
  /** optional help message  */
  help?: TextMessage;
  /** optional placeholder message  */
  placeholder?: TextMessage;

  visibleEvaluator?: Evaluator<boolean>;
  visible: boolean = true;

  requiredEvaluator?: Evaluator<boolean>;
  required: boolean = true;

  readonlyEvaluator?: Evaluator<boolean>;
  readonly: boolean = false;

  evaluationId: number = 0;
  // a validator to check the given fact
  _validator?: Validator;

  factEvaluator?: Evaluator<T>;

  private _fact!: Fact<T>;
  protected onFactChangeSubscriptions: Set<onFactChangeCallback<T>> | undefined;
  private readonly boundOnChange: onFactChangeCallback<T>;

  constructor(id: string, type: QuestionType, title: TextMessage) {
    super(id, ItemType.Question, title);
    this.questionType = type;
    this.boundOnChange = this.onChange.bind(this);
    this.visible = true;
    this.fact = new Fact<T>();
  }

  public addFactChangeListener(notify: onFactChangeCallback<T>): void {
    if (!this.onFactChangeSubscriptions) {
      this.onFactChangeSubscriptions = new Set<onFactChangeCallback<T>>();
    }
    this.onFactChangeSubscriptions.add(notify);
  }

  public removeFactChangeListener(notify: onFactChangeCallback<T>): boolean {
    if (!this.onFactChangeSubscriptions) {
      return false;
    }
    return this.onFactChangeSubscriptions.delete(notify);
  }

  private onChange(fact: Fact<T>): void {
    // console.debug('Fact changed', this.path, fact.toString())
    if (this.onFactChangeSubscriptions) {
      this.onFactChangeSubscriptions.forEach((notify) => {
        notify(fact, ChangeAction.Change);
      });
    }

    if (this.onChangeSubscriptions) {
      this.onChangeSubscriptions.forEach((notify) => {
        notify(this, ChangeAction.Change);
      });
    }
  }

  public read(o: any): this {
    if (!o) {
      throw new Error('cann not read question from undefined');
    }
    super.read(o);
    ['questionType'].forEach((required: string) => {
      if (!Object.prototype.hasOwnProperty.call(o, required)) {
        throw new Error("missing '" + required + "' attribute");
      }
    });
    if (typeof o.questionType === 'string') {
      this.questionType = QuestionType[o.questionType] as any as QuestionType;
    } else {
      this.questionType = o.questionType as QuestionType;
    }

    if (Object.prototype.hasOwnProperty.call(o, 'validator') && o.validator !== undefined) {
      this.validator = validatorFromAny(o.validator);
    }

    if (Object.prototype.hasOwnProperty.call(o, 'help') && o.help !== undefined) {
      this.help = readTextMessage(o.help, this.path);
    }
    if (Object.prototype.hasOwnProperty.call(o, 'placeholder') && o.placeholder !== undefined) {
      this.placeholder = readTextMessage(o.placeholder, this.path);
    }
    if (Object.prototype.hasOwnProperty.call(o, 'description') && o.description !== undefined) {
      this.description = readTextMessage(o.description, this.path);
    }

    if (Object.prototype.hasOwnProperty.call(o, 'visible') && o.visible !== undefined) {
      if (typeof o.visible === 'boolean') {
        this.visible = o.visible;
      } else {
        if (this.visibleEvaluator === undefined) {
          this.visibleEvaluator = new PropertyEvaluator<boolean>('true', this, 'visible');
        }
        this.visibleEvaluator = this.visibleEvaluator.read(o.visible);
      }
    }

    if (Object.prototype.hasOwnProperty.call(o, 'required') && o.required !== undefined) {
      if (typeof o.required === 'boolean') {
        this.required = o.required;
      } else {
        if (this.requiredEvaluator === undefined) {
          this.requiredEvaluator = new PropertyEvaluator<boolean>('true', this, 'required');
        }
        this.requiredEvaluator = this.requiredEvaluator.read(o.required);
      }
    }

    if (Object.prototype.hasOwnProperty.call(o, 'readonly') && o.readonly !== undefined) {
      if (typeof o.readonly === 'boolean') {
        this.readonly = o.readonly;
      } else {
        if (this.readonlyEvaluator === undefined) {
          this.readonlyEvaluator = new PropertyEvaluator<boolean>('false', this, 'readonly');
        }
        this.readonlyEvaluator = this.readonlyEvaluator.read(o.readonly);
      }
    }

    if (Object.prototype.hasOwnProperty.call(o, 'fact') && o.fact !== undefined) {
      if (o.fact.length > 1 && o.fact[0] === '{' && o.fact[o.fact.length - 1] === '}') {
        const ev = new FactEvaluator<T>('true', this.fact);
        ev.read(o.fact);
        this.factEvaluator = ev;
      } else {
        // only Date questions turn stored strings into dates
        const dates = this.questionType === QuestionType.Date;
        const s = this._fact.onChangeSubscriptions;
        if (s) {
          this._fact = this.fact.read(o.fact, dates);
          this._fact.onChangeSubscriptions = s;
        } else {
          this.fact = this.fact.read(o.fact, dates);
        }
      }
    }

    /*
    if (Object.prototype.hasOwnProperty.call(o, 'factEvaluator') && (o.factEvaluator !== undefined)) {
      const ev = new FactEvaluator('true', this.fact)
      ev.read(o.factEvaluator)
      this.factEvaluator = ev
    }
  */
    return this;
  }

  public save(): any {
    const result = super.save();
    result.questionType = QuestionType[this.questionType];
    if (this.help !== undefined) {
      result.help = saveTextMessage(this.help);
    }
    if (this.placeholder !== undefined) {
      result.placeholder = saveTextMessage(this.placeholder);
    }
    if (this.description !== undefined) {
      result.description = saveTextMessage(this.description);
    }
    if (this._validator !== undefined) {
      result.validator = this._validator.save();
    }
    if (this.visibleEvaluator) {
      result.visible = this.visibleEvaluator.save();
    } else {
      if (!this.visible) {
        result.visible = this.visible;
      }
    }
    if (this.requiredEvaluator) {
      result.required = this.requiredEvaluator.save();
    } else {
      if (!this.required) {
        result.required = this.required;
      }
    }
    if (this.readonlyEvaluator) {
      result.readonly = this.readonlyEvaluator.save();
    } else {
      if (this.readonly) {
        result.readonly = this.readonly;
      }
    }
    if (this.factEvaluator) {
      result.fact = this.factEvaluator.save();
    } else {
      // every defined value is saved, 0, false and '' included
      if (this._fact?.raw !== undefined) {
        result.fact = this._fact.save();
      }
    }
    return result;
  }

  /** The question's own validator, else the one of its question type (undefined: none). */
  public get validator(): Validator | undefined {
    return this._validator ?? this.defaultValidator();
  }

  public set validator(validator: Validator | undefined) {
    this._validator = validator;
  }

  /**
   * The validator of a question without its own: Text/Generic for Open,
   * Suggestions and Comment, Numeric for Numeric, Date for Date; none for
   * Complex and List. Options questions always have their own, built from
   * their options; ScaleQuestion overrides this.
   */
  protected defaultValidator(): Validator | undefined {
    switch (this.questionType) {
      case QuestionType.Open:
      case QuestionType.Suggestions:
      case QuestionType.Comment:
        return QuestionObject.DEFAULT_VALIDATOR;
      case QuestionType.Numeric:
        return QuestionObject.DEFAULT_NUMERIC_VALIDATOR;
      case QuestionType.Date:
        return QuestionObject.DEFAULT_DATE_VALIDATOR;
      default:
        return undefined;
    }
  }

  public getValidator<T extends Validator>(): T | undefined {
    return this.validator as T | undefined;
  }

  /**
   * Validates the answer. A hidden question is not validated. An empty answer
   * (isEmptyAnswer) gives one `required` error when the question is required
   * and nothing otherwise; validators run only on non-empty answers.
   */
  public validate(ctx: ExecutionContext): ValidationContext {
    const validator = this.validator;
    if (!this.visible) {
      return new ValidationContext(this.fact);
    }
    if (isEmptyAnswer(this.fact.raw)) {
      const result = new ValidationContext(this.fact);
      if (this.required) {
        result.diagnostics.push(
          new ValidationError(QuestionObject.errors_required, undefined, this)
        );
      }
      return result;
    }
    if (validator === undefined) {
      return new ValidationContext(this.fact);
    }
    return validator.validate(ctx, this.fact);
  }

  public get fact(): Fact<T> {
    return this._fact;
  }

  public set fact(fact: Fact<T>) {
    if (fact === this._fact) {
      return;
    }
    if (this._fact) {
      this._fact.removeFactChangeListener(this.boundOnChange);
    }
    this._fact = fact;
    if (this._fact) {
      fact.addFactChangeListener(this.boundOnChange);
    }
  }

  public setFactValue(val?: T | string, i18nContext?: I18nContext, timestamp?: number): void {
    if (this._fact) {
      this._fact.setValue(val, i18nContext, timestamp);
    } else {
      this._fact = new Fact<T>();
      if (val) {
        this._fact.setValue(val, i18nContext, timestamp);
      }
    }
  }
}
