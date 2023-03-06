import { Question, QuestionType } from '.'
import type { TextMessage } from './i18n'

export class NumericQuestion extends Question<number> {
  constructor (id: string, title: TextMessage) {
    super(id, QuestionType.Numeric, title)
  }
}
