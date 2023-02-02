import { MessageCollection, I18nContext, Catalog, itemFromAny, type Options, type OptionMap } from '..'

export class ExecutionContext {
  i18nContext: I18nContext
  catalog: Catalog
  readonly messages: MessageCollection

  level: number = 0

  // hold what every you additionaly need here
  custom: any

  constructor (catalog?: Catalog, i18nContext?: I18nContext, messages?: MessageCollection) {
    if (catalog === undefined) {
      catalog = new Catalog('empty', 'Empty')
    }
    if (i18nContext !== undefined) {
      this.i18nContext = i18nContext
    } else {
      this.i18nContext = I18nContext.Global
    }
    if (messages !== undefined) {
      this.messages = messages
    } else {
      this.messages = MessageCollection.Global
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

  getOptions (options: Options): OptionMap {
    return this.messages.getOptions(options)
  }
}

export interface Renderer {
  render: (ctx: ExecutionContext, recursive?: boolean) => string
}
