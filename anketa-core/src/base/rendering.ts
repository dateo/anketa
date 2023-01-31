import { ValidationContext, I18nContext, type Catalog, itemFromAny } from '../'

export class RenderContext {
  validationContext: ValidationContext
  i18nContext: I18nContext
  catalog: Catalog

  level: number = 0

  // hold what every you additionaly need here
  custom: any

  constructor (catalog: Catalog, i18nContext?: I18nContext, validationContext?: ValidationContext) {
    if (i18nContext != null) {
      this.i18nContext = i18nContext
    } else {
      this.i18nContext = I18nContext.Global
    }
    if (validationContext != null) {
      this.validationContext = validationContext
    } else {
      this.validationContext = new ValidationContext()
    }
    const ser = catalog.save()
    this.catalog = itemFromAny(ser) as Catalog
  }

  indent (fill?: string): string {
    if (fill === undefined) {
      fill = ' '
    }
    let result = ''
    for (let i = 0; i < this.level; i++) {
      result += fill
    }
    return result
  }
}

export interface Renderer {
  render: (ctx: RenderContext, recursive?: boolean) => string
}
