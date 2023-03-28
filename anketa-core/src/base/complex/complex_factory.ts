import { ComplexValue } from './complex_value'

export type InitFunction = new (init?: any) => ComplexValue

class Factory {
  registeredClasses = new Map<string, InitFunction>()

  public registerClass (Constr: InitFunction): void {
    this.registeredClasses.set(Constr.name, Constr)
  }

  public isClassRegistered (name: string): boolean {
    return this.registeredClasses.has(name)
  }

  public new<T extends ComplexValue>(name: string, init?: any): T {
    if (!this.registeredClasses.has(name)) {
      throw new Error('Unknown Class ' + name)
    }
    const ValueConstructor = this.registeredClasses.get(name) as new (init?: any) => T
    if (!ValueConstructor) {
      throw new Error('Unknown Class ' + name)
    }
    const result = new ValueConstructor(init)
    return result
  }
}

export const ComplexFactory = new Factory()
ComplexFactory.registerClass(ComplexValue)
