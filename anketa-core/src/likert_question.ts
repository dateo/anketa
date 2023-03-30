import { type Options, type TextMessage } from './i18n/text_message'
import { OptionsQuestion } from './options_question'
import { QuestionType } from './types'

// see: https://www.extension.iastate.edu/documents/anr/likertscaleexamplesforsurveys.pdf

export class LikertQuestion extends OptionsQuestion {
  constructor (id: string, title: TextMessage, options: Options) {
    super(id, title, options, QuestionType.Likert)
  }
}
