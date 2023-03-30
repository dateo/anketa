import { type Serializable } from '../serializable'
import { Catalog } from '../../catalog'
import { Translation } from '../../i18n'

export class ComplexValue implements Serializable {
  _type: string

  constructor (type: string, init?: any) {
    this._type = type
    this.apply(init)
  }

  public apply (init?: any): void {
    if (init) {
      for (const prop in init) {
        if (prop === '_type') {
          continue
        }
        (this as any)[prop] = init[prop]
      }
    }
  }

  getForm (): Catalog {
    const c = new Catalog(this._type, [new Translation('en', this._type)])
    return c
  }

  public toString (): string {
    return '[ComplexValue(' + this._type + ')]'
  }

  public read (o: any): this {
    return this
  }

  public save (): any {
    const result = {} as any
    for (const prop in this) {
      result[prop] = this[prop]
    }
    return result
  }
}
