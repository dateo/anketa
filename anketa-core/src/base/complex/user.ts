import { ComplexFactory } from './complex_factory'
import { ComplexValue } from './complex_value'

export class User extends ComplexValue {
  id!: string
  firstname?: string
  lastname?: string

  constructor (init?: any) {
    super('User', init)
    console.log('NEW USER')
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

ComplexFactory.registerClass(User as new (init?: any) => User)
