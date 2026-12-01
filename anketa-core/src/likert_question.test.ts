import { QuestionType } from './base';
import { LikertScale } from './i18n';
import { I18nContext, MessageCollection } from './i18n/message_context';
import { Translation } from './i18n/translation';
import { questionFromAny } from './item_factory';
import { LikertQuestion } from './likert_question';

describe('testing LikertQuestion class ', () => {
  test('constructor', () => {
    MessageCollection.Global.setTranslations('question/one/title', [
      new Translation('en', 'Question One'),
      new Translation('de', 'Frage eins'),
    ]);
    const question = new LikertQuestion('question', 'question/one/title', LikertScale.agreement_5);
    expect(question.questionType).toBe(QuestionType.Likert);
    let ctx = new I18nContext('de-DE');
    expect(ctx.render(question.title)).toBe('Frage eins');
    ctx = new I18nContext('en-US');
    expect(ctx.render(question.title)).toBe('Question One');
  });

  test('serialize LikertQuestion', () => {
    const question = new LikertQuestion('question', 'question/one/title', LikertScale.agreement_5);
    // roundtrip serialization
    const ser = question.save();
    const read = questionFromAny(ser);
    // should be same as source
    expect(read).toMatchItem(question);
  });
});
