import { type TextMessage } from './i18n/text_message'
import { Question } from './question'
import { QuestionType } from './types'
import { DateValidator } from './validation/date_validator'

export class DateQuestion extends Question<Date> {
  constructor (id: string, title: TextMessage) {
    super(id, QuestionType.Date, title)
    this.validator = new DateValidator()
  }
}
