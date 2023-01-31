import { Question, QuestionType, type Options, OptionsValidator, type TextMessage } from '.'

export class OptionsQuestion extends Question {
  private _options: Options

  constructor (id: string, title: TextMessage, options: Options) {
    super(id, QuestionType.Options, title)
    this._options = options
    this._validator = new OptionsValidator(this._options)
  }

  public read (o: any): this {
    super.read(o)
    if (Object.prototype.hasOwnProperty.call(o, 'options')) {
      this._options = o.options
    }
    if (this._options !== undefined) {
      this._validator = new OptionsValidator(this._options)
    }
    return this
  }

  public save (): any {
    let result = super.save()
    result = {
      ...result,
      ...{
        options: this._options
      }
    }
    return result
  }
}
