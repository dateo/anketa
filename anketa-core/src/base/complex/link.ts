import { ComplexFactory } from './complex_factory'
import { ComplexValue } from './complex_value'

export class Link extends ComplexValue {
  url!: string
  description?: string
  author?: string
  created?: Date
  modified?: Date

  constructor (init?: any) {
    super('Link', init)
  }
}

ComplexFactory.registerClass(Link as new (init?: any) => Link)
