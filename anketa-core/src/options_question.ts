import { Question, QuestionType, Options, TextMessage  } from '.'

export class OptionsQuestion extends Question {
  private _options: Options

  constructor (id: string, title: TextMessage) {
    super(id, QuestionType.Options, title)
    this._options = OptionsQuestion.
  }

  public read (o: any): this {
    super.read(o)
    return this
  }

  public save (): any {
    let result = super.save()

    return result
  }
}
