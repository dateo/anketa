import { ValidatorType } from '../types'
import { type Validator, TextValidator, NumericValidator, ScaleValidator, OptionsValidator, DateValidator, MarkdownValidator } from './'

export function validatorFromAny (src: any): Validator {
  if (!Object.prototype.hasOwnProperty.call(src, 'type')) {
    throw new Error('no type specified')
  }

  let qt: ValidatorType
  if (typeof (src.type) === 'string') {
    qt = (ValidatorType[src.type] as any) as ValidatorType
  } else {
    qt = src.type as ValidatorType
  }
  switch (qt) {
    case ValidatorType.Numeric as ValidatorType: {
      const q = new NumericValidator()
      q.read(src)
      return q
    }
    case ValidatorType.Text as ValidatorType: {
      const q = new TextValidator()
      q.read(src)
      return q
    }
    case ValidatorType.Scale as ValidatorType: {
      const q = new ScaleValidator()
      q.read(src)
      return q
    }
    case ValidatorType.Options as ValidatorType: {
      const q = new OptionsValidator('')
      q.read(src)
      return q
    }
    case ValidatorType.Date as ValidatorType: {
      const q = new DateValidator()
      q.read(src)
      return q
    }
    case ValidatorType.Markdown as ValidatorType: {
      const q = new MarkdownValidator()
      q.read(src)
      return q
    }
  }
  throw new Error(`unsupported validator type ${ValidatorType[src.type]}`)
}
