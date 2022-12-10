import { Question, QuestionType } from '.'
import type { TextMessage } from './i18n'

export class NumericQuestion extends Question {
  constructor (id: string, title: TextMessage) {
    super(id, QuestionType.Numeric, title)
  }

  public read (o: any): this {
    super.read(o);


    return this
  }

  public save (): any {
    let result = super.save()
    result = {
      ...result,
      ...{
        questionType: this.questionType
      }
    }
    return result
  }
}
