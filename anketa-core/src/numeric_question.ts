import { type TextMessage } from './i18n/text_message'
import { Question } from './question'
import { QuestionType } from './types'

export class NumericQuestion extends Question<number> {
  constructor (id: string, title: TextMessage) {
    super(id, QuestionType.Numeric, title)
  }
}
