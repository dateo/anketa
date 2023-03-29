import { Translation } from '../../i18n'
import { ComplexFactory } from './complex_factory'
import { ComplexValue } from './complex_value'
import { Catalog } from '../../catalog'

export class User extends ComplexValue {
  userid!: string
  firstname?: string
  lastname?: string

  constructor (init?: any) {
    super('User', init)
  }

  static getForm (): Catalog {
    const c = new Catalog('User', [new Translation('en', 'User'), new Translation('de', 'Benutzer')])
    return c
  }

  public get fullname (): string {
    if (this.firstname && this.lastname) {
      return this.firstname + ' ' + this.lastname
    }
    if (this.lastname) {
      return '<?> ' + this.lastname
    }
    if (this.firstname) {
      return this.firstname + '  <?>'
    }
    return '<? ?>'
  }
}

ComplexFactory.registerClass({ Constructor: User as new (init?: any) => User, form: User.getForm() })
