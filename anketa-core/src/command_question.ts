import { QuestionType } from './base';
import { TextMessage } from './i18n';
import { QuestionObject } from './question_object';

export class CommentQuestion extends QuestionObject<string> {
  user: string;

  constructor(id: string, title: TextMessage, user: string) {
    super(id, QuestionType.Comment, title);
    this.user = user;
  }

  public read(o: any): this {
    super.read(o);
    return this;
  }

  public save(): any {
    let result = super.save();
    result = {
      ...result,
      ...{
        user: this.user,
      },
    };
    return result;
  }
}
