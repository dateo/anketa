import { Translation } from '../../i18n'
import { ComplexFactory } from './complex_factory'
import { ComplexValue } from './complex_value'
import { Catalog } from '../../catalog'

export class Generic extends ComplexValue {
  constructor (init?: any) {
    super('Generic', init)
  }

  static getForm (): Catalog {
    const c = new Catalog('Generic', [new Translation('en', 'Generic'), new Translation('de', 'Generic')])
    return c
  }
}

ComplexFactory.registerClass({ name: 'Generic', Constructor: Generic as new (init?: any) => Generic, form: Generic.getForm })
