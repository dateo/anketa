import { GlobalMessages, Translation, ValidatorType } from '..'
import { NumericValidator, ValidationContext, ValidationError } from '.'

export class ScaleValidator extends NumericValidator {
  step: number = 1

  constructor () {
    super(ValidatorType.Scale)
  }

  static range_errors_out_of_scale = 'default.validators.scale.errors.out_of_scale'
  static {
    GlobalMessages.setTranslations(ScaleValidator.range_errors_out_of_scale, [new Translation('en', 'Value not on scale'), new Translation('de', 'Eingabewert nicht auf der Skala')])
  }

  public validate (val: string, ctx: ValidationContext): boolean {
    let result = super.validate(val, ctx)
    let nVal: number
    if (this.decimals > 0) {
      nVal = ctx.i18nContext.parseFloat(val)
    } else {
      nVal = ctx.i18nContext.parseInt(val)
    }

    if (nVal % this.step !== 0) {
      ctx.diagnostics.push(new ValidationError(ScaleValidator.range_errors_out_of_scale, undefined, ctx.current !== undefined ? ctx.current : this, undefined))
      result = false
    }
    return result
  }

  public read (o: any): this {
    super.read(o)
    if (Object.prototype.hasOwnProperty.call(o, 'step')) {
      this.step = o.step
    } else {
      this.step = 1
    }
    return this
  }

  public save (): any {
    const result = super.save()
    if (this.step !== 1) {
      result.step = this.step
    }
    return result
  }

  public get decimals (): number {
    return super.decimals
  }

  public set decimals (val: number) {
    super.decimals = val
  }
}
