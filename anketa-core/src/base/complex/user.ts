import { Translation } from '../../i18n'
import { ComplexFactory } from './complex_factory'
import { ComplexValue } from './complex_value'
import { Catalog } from '../../catalog'

export class User extends ComplexValue {
  userid!: string
  firstname?: string
  surname?: string

  constructor (init?: any) {
    super('User', init)
  }

  static getForm (): Catalog {
    const c = new Catalog('User', [new Translation('en', 'User'), new Translation('de', 'Benutzer')])
    c.addChild(Catalog.default.cloneItem('personal.email'))
    c.addChild(Catalog.default.cloneItem('personal.name.firstname'))
    c.addChild(Catalog.default.cloneItem('personal.name.surname'))
    c.addChild(Catalog.default.cloneItem('personal.name.title'))
    c.addChild(Catalog.default.cloneItem('personal.company'))
    c.addChild(Catalog.default.cloneItem('personal.job_title'))
    return c
  }

  public get fullname (): string {
    if (this.firstname && this.surname) {
      return this.firstname + ' ' + this.surname
    }
    if (this.surname) {
      return '<?> ' + this.surname
    }
    if (this.firstname) {
      return this.firstname + '  <?>'
    }
    return '<? ?>'
  }
}

ComplexFactory.registerClass({ name: 'User', Constructor: User as new (init?: any) => User, form: User.getForm })
