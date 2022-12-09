import { GlobalMessages, Translation, ValidatorType } from "../";
import { ValidationContext, ValidationError, Validator } from "./";


var hasLineBreaks = /[\n\r]+/s;


export class TextValidator extends Validator {
  min_length: number = 1;
  max_length: number = 512;
  multi_line: boolean = false;
  private _pattern: RegExp | undefined;

  static text_errors_to_short = "default.validators.text.errors.to_short";
  static text_errors_to_long = "default.validators.text.errors.to_long";
  static text_errors_pattern = "default.validators.text.errors.pattern";
  static text_errors_multiline = "default.validators.text.errors.multiline";
  static {
    GlobalMessages.setTranslations(TextValidator.text_errors_to_short, [new Translation("en", "Value is to short"), new Translation("de", "Eingabe zu kurz")]);
    GlobalMessages.setTranslations(TextValidator.text_errors_to_long, [new Translation("en", "Value is to long"), new Translation("de", "Eingabe zu lang")]);
    GlobalMessages.setTranslations(TextValidator.text_errors_pattern, [new Translation("en", "Value does not match required pattern"), new Translation("de", "Eingabe entspricht nicht dem erforderlichen Muster")]);
    GlobalMessages.setTranslations(TextValidator.text_errors_multiline, [new Translation("en", "Value must be single line"), new Translation("de", "Eingabe muss einzeilig sein")]);
  }

  constructor() {
    super(ValidatorType.Text);
  }

  public validate(val: string, ctx: ValidationContext): boolean {
    let result = true;
    if (val.length < this.min_length) {
      ctx.diagnostics.push(new ValidationError(TextValidator.text_errors_to_short, undefined, ctx.current || this));
      result = false;
    }

    if (val.length > this.max_length) {
      ctx.diagnostics.push(new ValidationError(TextValidator.text_errors_to_long, undefined, ctx.current || this));
      result = false;
    }

    if (this.pattern && !this.pattern.test(val)) {
      ctx.diagnostics.push(new ValidationError(TextValidator.text_errors_pattern, undefined, ctx.current || this));
      result = false;
    }

    if (!this.multi_line && hasLineBreaks.test(val)) {
      ctx.diagnostics.push(new ValidationError(TextValidator.text_errors_multiline, undefined, ctx.current || this));
      result = false;
    }

    return result;
  }

  public read(o: any): this {
    if (o.hasOwnProperty("min_length")) {
      this.min_length = o.min_length;
    }
    if (o.hasOwnProperty("max_length")) {
      this.max_length = o.max_length;
    }
    if (o.hasOwnProperty("pattern")) {
      this.pattern = o.pattern;
    }
    if (o.hasOwnProperty("multi_line")) {
      this.multi_line = o.multi_line;
    }

    return this;
  }

  public save(): any {
    let result = {
      id: this.type
    } as any;
    if (this.min_length != Number.MIN_SAFE_INTEGER) {
      result.min_length = this.min_length;
    }
    if (this.max_length != Number.MAX_SAFE_INTEGER) {
      result.max_length = this.max_length;
    }
    if (this._pattern) {
      result.pattern = this._pattern.source;
    }
    if (this.multi_line) {
      result.multi_line = this.multi_line;
    }
    return result;
  }

  public get pattern(): RegExp | undefined {
    return this._pattern;
  }
  public set pattern(val: string | RegExp | undefined) {
    if (!val) {
      this._pattern = undefined;
      return;
    }
    if (typeof (val) === "string") {
      val = new RegExp(val, "s");
    }
    this._pattern = val;
  }
}
