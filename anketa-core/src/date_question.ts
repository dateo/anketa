import { Question, QuestionType } from '.'
import type { TextMessage } from './i18n'
import { DateValidator } from './validation'

export class DateQuestion extends Question<Date> {
  constructor (id: string, title: TextMessage) {
    super(id, QuestionType.Date, title)
    this.validator = new DateValidator()
  }
}
