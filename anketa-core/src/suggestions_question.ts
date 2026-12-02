import { QuestionType } from './base';
import { type Options, type TextMessage } from './i18n';
import { OptionsQuestion } from './options_question';

/**
 * Free text with suggestions. The options are only suggestions: the answer is
 * validated like an Open question (Text/Generic), and a `validator` in the
 * catalog is ignored as for the other options questions.
 */
export class SuggestionsQuestion extends OptionsQuestion {
  constructor(id: string, title: TextMessage, options: Options) {
    super(id, title, options, QuestionType.Suggestions);
    this._validator = undefined;
  }

  public read(o: any): this {
    super.read(o);
    this._validator = undefined;
    return this;
  }

  public save(): any {
    return super.save();
  }
}
