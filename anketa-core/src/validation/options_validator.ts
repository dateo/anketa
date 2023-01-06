import { GlobalMessages, Translation, ValidatorType, OptionsValidatorType, TextMessage, Options } from '..'
import { ValidationContext, ValidationError, Validator } from '.'
import { resourceLimits } from 'worker_threads'

export class OptionsValidator extends Validator {
  private _subType: OptionsValidatorType = OptionsValidatorType.Generic
  private _options: Options
  private multiple_choice: boolean

  static errors_not_an_option = 'default.validators.options.errors.not_an_option'

  static options_yes_no = 'options.yes_no'
  static options_true_false = 'options.true_false'

  static {
    GlobalMessages.setTranslations(OptionsValidator.errors_not_an_option, [new Translation('en', 'Not a valid option'), new Translation('de', 'Keine gültige Auswahl')])

    GlobalMessages.setTranslations(`${OptionsValidator.options_yes_no}.yes`, [new Translation('en', 'yes'), new Translation('de', 'Ja')])
    GlobalMessages.setTranslations(`${OptionsValidator.options_yes_no}.no`, [new Translation('en', 'no'), new Translation('de', 'Nein')])

    GlobalMessages.setTranslations(`${OptionsValidator.options_true_false}.true`, [new Translation('en', 'true'), new Translation('de', 'wahr')])
    GlobalMessages.setTranslations(`${OptionsValidator.options_true_false}.false`, [new Translation('en', 'false'), new Translation('de', 'falsch')])
  }

  constructor (subType?: OptionsValidatorType) {
    super(ValidatorType.Options)
    this._options = new Map<string, TextMessage>()
    this.multiple_choice = false
    if (subType !== undefined) {
      this.subType = subType
    }
  }

  public validate (ctx: ValidationContext): boolean {
    let result = true
    let val = ctx.strValue
    const options = ctx.getOptions(this._options)
    if (!options.has(val)) {
      ctx.diagnostics.push(new ValidationError(OptionsValidator.errors_not_an_option, undefined, ctx.current !== undefined ? ctx.current : this))
      result = false
    }
    return result
  }

  public read (o: any): this {
    super.read(o)

    if (Object.prototype.hasOwnProperty.call(o, 'subType')) {
      if (typeof (o.subType) === 'string') {
        this.subType = (OptionsValidatorType[o.subType] as any) as OptionsValidatorType
      } else {
        this.subType = o.subType as OptionsValidatorType
      }
    } else {
      this._subType = OptionsValidatorType.Generic

      if (Object.prototype.hasOwnProperty.call(o, 'options')) {
        if (typeof (o.options) === 'string') {
          this._options = o.options
        } else {
          this._options = new Map<string, TextMessage>()
          for (const k in o.options) {
            this._options.set(k, o.options[k])
          }
        }
      } else {
        this._options = new Map<string, TextMessage>()
      }
    }

    if (Object.prototype.hasOwnProperty.call(o, 'multiple_choice')) {
      this.multiple_choice = o.multiple_choice;
    }

    return this
  }

  public save (): any {
    const result = super.save()
    if (this._subType !== OptionsValidatorType.Generic) {
      result.subType = OptionsValidatorType[this._subType]
    } else {
      if (typeof (this._options) === 'string') {
        result.options = this._options
      } else if (this._options.size > 0) {
        result.options = Object.fromEntries(this._options)
      }
    }
    if (this.multiple_choice) {
      result.multiple_choice = this.multiple_choice
    }
    return result
  }

  public get subType (): OptionsValidatorType {
    return this._subType
  }

  public set subType (subType: OptionsValidatorType) {
    switch (subType) {
      case OptionsValidatorType.YesNo: {
        this._options = OptionsValidator.options_yes_no
        break
      }
      case OptionsValidatorType.TrueFalse: {
        this._options = OptionsValidator.options_true_false
        break
      }
      default: {
        throw new Error('unsupportet sub type')
      }
    }
    this._subType = subType
  }

  public get options (): Options {
    return this._options
  }

  public set options (options: Options) {
    this._options = options
  }
}
