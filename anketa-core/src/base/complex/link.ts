import { Translation } from '../../i18n'
import { ComplexFactory } from './complex_factory'
import { ComplexValue } from './complex_value'
import { Catalog } from '../../catalog'
import { type Question } from '../../question'

export class Link extends ComplexValue {
  url!: string
  description?: string
  author?: string
  created?: Date
  modified?: Date

  constructor (init?: any) {
    super('Link', init)
  }

  static getForm (): Catalog {
    const c = new Catalog('Link', [new Translation('en', 'Link'), new Translation('de', 'Verknüpfung')])
    c.addChild(Catalog.default.cloneItem('typed.uri'))
    const desc = Catalog.default.cloneItem('typed.description') as Question<any>
    desc.required = false
    c.addChild(desc)
    c.addChild(Catalog.default.cloneItem('typed.description'))
    return c
  }
}

ComplexFactory.registerClass({ name: 'Link', Constructor: Link as new (init?: any) => Link, form: Link.getForm })
