import { QuestionType, type Options, OptionsQuestion } from '.'
import { type TextMessage } from './i18n'

// see: https://www.extension.iastate.edu/documents/anr/likertscaleexamplesforsurveys.pdf

export class LikertQuestion extends OptionsQuestion {
  constructor (id: string, title: TextMessage, options: Options) {
    super(id, title, options, QuestionType.Likert)
  }
}
