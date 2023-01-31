import { ValidationContext, I18nContext } from '../'

export class RenderContext {
  validationContext: ValidationContext;
  i18nContext: I18nContext;

  level: number = 0;

  // hold what every you additionaly need here
  custom: any;

  constructor(i18nContext?: I18nContext, validationContext?: ValidationContext) {
    if (i18nContext) {
      this.i18nContext = i18nContext
    } else {
      this.i18nContext = I18nContext.Global
    }
    if (validationContext) {
      this.validationContext = validationContext;
    } else {
      this.validationContext = new ValidationContext()
    }
  }


  indent(fill?: string): string {
    if (!fill) {
      fill = " "
    }
    let result = ""
    for (let i=0; i< this.level; i++) {
      result += fill
    }
    return result;
  }

}

export interface Renderer {
  render (ctx: RenderContext, recursive?: boolean): string
}
