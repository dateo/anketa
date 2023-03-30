import { type Options, type TextMessage } from './i18n/text_message'
import { OptionsQuestion } from './options_question'
import { QuestionType } from './types'

export class SuggestionsQuestion extends OptionsQuestion {
  constructor (id: string, title: TextMessage, options: Options) {
    super(id, title, options, QuestionType.Suggestions)
    this.setSuggestOnly(true)
  }

  public read (o: any): this {
    super.read(o)
    this.setSuggestOnly(true)
    return this
  }

  public save (): any {
    return super.save()
  }
}
