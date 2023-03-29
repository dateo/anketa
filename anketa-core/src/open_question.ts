import { QuestionType } from './types'
import { Question } from './question'
import type { TextMessage } from './i18n'

export class OpenQuestion extends Question<string> {
  constructor (id: string, title: TextMessage) {
    super(id, QuestionType.Open, title)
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
