import { GlobalMessages, Translation, ValidatorType } from '../'
import { TextValidatorType } from '../types'
import { type ValidationContext, ValidationError, Validator } from './'

const hasLineBreaks = /[\n\r]+/s

const emailPattern = /[a-z0-9!#$%&'*+/=?^_‘{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_‘{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/i
const namePattern = /^(\p{L}+[ .,-]*\p{L}*)+$/u

export class TextValidator extends Validator {
  private _subType: TextValidatorType = TextValidatorType.Generic
  private _pattern: RegExp | undefined
  min_length: number = 1
  max_length: number = 512
  multi_line: boolean = false

  static text_errors_to_short = 'default.validators.text.errors.to_short'
  static text_errors_to_long = 'default.validators.text.errors.to_long'
  static text_errors_pattern = 'default.validators.text.errors.pattern'
  static text_errors_multiline = 'default.validators.text.errors.multiline'
  static {
    GlobalMessages.setTranslations(TextValidator.text_errors_to_short, [new Translation('en', 'Value is to short'), new Translation('de', 'Eingabe zu kurz')])
    GlobalMessages.setTranslations(TextValidator.text_errors_to_long, [new Translation('en', 'Value is to long'), new Translation('de', 'Eingabe zu lang')])
    GlobalMessages.setTranslations(TextValidator.text_errors_pattern, [new Translation('en', 'Value does not match required pattern'), new Translation('de', 'Eingabe entspricht nicht dem erforderlichen Muster')])
    GlobalMessages.setTranslations(TextValidator.text_errors_multiline, [new Translation('en', 'Value must be single line'), new Translation('de', 'Eingabe muss einzeilig sein')])
  }

  constructor (subType?: TextValidatorType) {
    super(ValidatorType.Text)
    if (subType !== undefined) {
      this.subType = subType
    }
  }

  public validate (ctx: ValidationContext): boolean {
    let result = true
    const val = ctx.strValue
    if (val.length < this.min_length) {
      ctx.diagnostics.push(new ValidationError(TextValidator.text_errors_to_short, undefined, ctx.current !== undefined ? ctx.current : this))
      result = false
    }

    if (val.length > this.max_length) {
      ctx.diagnostics.push(new ValidationError(TextValidator.text_errors_to_long, undefined, ctx.current !== undefined ? ctx.current : this))
      result = false
    }

    if ((this.pattern != null) && !this.pattern.test(val)) {
      ctx.diagnostics.push(new ValidationError(TextValidator.text_errors_pattern, undefined, ctx.current !== undefined ? ctx.current : this))
      result = false
    }

    if (!this.multi_line && hasLineBreaks.test(val)) {
      ctx.diagnostics.push(new ValidationError(TextValidator.text_errors_multiline, undefined, ctx.current !== undefined ? ctx.current : this))
      result = false
    }

    return result
  }

  public read (o: any): this {
    super.read(o)
    if (Object.prototype.hasOwnProperty.call(o, 'min_length')) {
      this.min_length = o.min_length
    }
    if (Object.prototype.hasOwnProperty.call(o, 'max_length')) {
      this.max_length = o.max_length
    }
    if (Object.prototype.hasOwnProperty.call(o, 'pattern')) {
      this.pattern = o.pattern
    }
    if (Object.prototype.hasOwnProperty.call(o, 'multi_line')) {
      this.multi_line = o.multi_line
    }

    if (Object.prototype.hasOwnProperty.call(o, 'subType')) {
      if (typeof (o.subType) === 'string') {
        this.subType = (TextValidatorType[o.subType] as any) as TextValidatorType
      } else {
        this.subType = o.subType as TextValidatorType
      }
    } else {
      this._subType = TextValidatorType.Generic
    }

    return this
  }

  public save (): any {
    const result = super.save()
    if (this._subType !== TextValidatorType.Generic) {
      result.subType = TextValidatorType[this._subType]
    } else {
      if (this._pattern != null) {
        result.pattern = this._pattern.source
      }
      if (this.min_length !== Number.MIN_SAFE_INTEGER) {
        result.min_length = this.min_length
      }
      if (this.max_length !== Number.MAX_SAFE_INTEGER) {
        result.max_length = this.max_length
      }
      if (this.multi_line) {
        result.multi_line = this.multi_line
      }
    }
    return result
  }

  public get subType (): TextValidatorType {
    return this._subType
  }

  public set subType (subType: TextValidatorType) {
    this._subType = subType
    switch (subType) {
      case TextValidatorType.EMail: {
        this._pattern = emailPattern
        this.min_length = 4
        this.max_length = 320
        this.multi_line = false
        break
      }
      case TextValidatorType.Name: {
        this._pattern = namePattern
        this.min_length = 2
        this.max_length = 100
        this.multi_line = false
        this.pattern = /^[A-Za-z\xC0-\xFF][A-Za-z\xC0-\xFF'-]+([ A-Za-z\xC0-\xFF][A-Za-z\xC0-\xFF'-]+)*$/
        break
      }
    }
  }

  public get pattern (): RegExp | undefined {
    return this._pattern
  }

  public set pattern (val: string | RegExp | undefined) {
    if (val === undefined || val === '') {
      this._pattern = undefined
      return
    }
    if (typeof (val) === 'string') {
      val = new RegExp(val, 's')
    }
    this._pattern = val
  }
}
