import { type Catalog } from '../../catalog'
import { type ComplexValue } from './complex_value'

export type InitFunction = new (init?: any) => ComplexValue
export type GetFormFunction = () => Catalog

export interface ComplexTypeRegistrationInfo {
  name: string
  Constructor: InitFunction
  form: GetFormFunction
}

// eslint-disable-next-line @typescript-eslint/no-extraneous-class
export class ComplexFactory {
  private static readonly registeredClasses = new Map<string, ComplexTypeRegistrationInfo>()
  private static readonly instanceid = new Date().getTime()

  public static registerClass (info: ComplexTypeRegistrationInfo): void {
    console.log('registerClass', ComplexFactory.instanceid, info)
    ComplexFactory.registeredClasses.set(info.name, info)
  } 

  public static isClassRegistered (name: string): boolean {
    console.log('isClassRegistered', ComplexFactory.instanceid, name)
    return ComplexFactory.registeredClasses.has(name)
  }

  public static getForm (name: string): Catalog {
    const registrationInfo = ComplexFactory.registeredClasses.get(name)
    if (!registrationInfo) {
      throw new Error('Unknown Class ' + name)
    }
    return registrationInfo.form()
  }

  public static new<T extends ComplexValue>(name: string, init?: any): T {
    if (!ComplexFactory.registeredClasses.has(name)) {
      throw new Error('Unknown Class ' + name)
    }
    const registrationInfo = ComplexFactory.registeredClasses.get(name) as ComplexTypeRegistrationInfo
    if (!registrationInfo) {
      throw new Error('Unknown Class ' + name)
    }
    const result = new registrationInfo.Constructor(init) as T
    return result
  }
}
