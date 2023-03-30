import { type TextMessage } from './i18n/text_message'
import { Question } from './question'
import { QuestionType } from './types'

export class ListQuestion extends Question<string> {
  constructor (id: string, title: TextMessage) {
    super(id, QuestionType.List, title)
  }

  public read (o: any): this {
    super.read(o)
    return this
  }

  public save (): any {
    let result = super.save()
    result = {
      ...result,
      ...{
      }
    }
    return result
  }
}
