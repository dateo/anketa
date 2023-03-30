import { type Catalog } from '../../catalog'
import { type ComplexValue } from './complex_value'

export type InitFunction = new (init?: any) => ComplexValue
export type GetFormFunction = () => Catalog

export interface ComplexTypeRegistrationInfo {
  Constructor: InitFunction
  form: GetFormFunction
}

class Factory {
  registeredClasses = new Map<string, ComplexTypeRegistrationInfo>()

  public registerClass (info: ComplexTypeRegistrationInfo): void {
    this.registeredClasses.set(info.Constructor.name, info)
  }

  public isClassRegistered (name: string): boolean {
    return this.registeredClasses.has(name)
  }

  public getForm (name: string): Catalog {
    const registrationInfo = this.registeredClasses.get(name)
    if (!registrationInfo) {
      throw new Error('Unknown Class ' + name)
    }
    return registrationInfo.form()
  }

  public new<T extends ComplexValue>(name: string, init?: any): T {
    if (!this.registeredClasses.has(name)) {
      throw new Error('Unknown Class ' + name)
    }
    const registrationInfo = this.registeredClasses.get(name) as ComplexTypeRegistrationInfo
    if (!registrationInfo) {
      throw new Error('Unknown Class ' + name)
    }
    const result = new registrationInfo.Constructor(init) as T
    return result
  }
}

export const ComplexFactory = new Factory()
