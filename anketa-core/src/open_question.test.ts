import { QuestionType } from './base';
import { I18nContext, MessageCollection } from './i18n/message_context';
import { Translation } from './i18n/translation';
import { questionFromAny } from './item_factory';
import { OpenQuestion } from './open_question';

describe('testing OpenQuestion class ', () => {
  test('constructor', () => {
    MessageCollection.Global.setTranslations('question.one.title', [
      new Translation('en', 'Question One'),
      new Translation('de', 'Frage eins'),
    ]);
    const question = new OpenQuestion('question', 'question.one.title');
    expect(question.questionType).toBe(QuestionType.Open);
    // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
    expect(`${question.title}`).toBe('Question One');
    let ctx = new I18nContext('de-DE');
    expect(ctx.render(question.title)).toBe('Frage eins');
    ctx = new I18nContext('en-US');
    expect(ctx.render(question.title)).toBe('Question One');
  });

  test('serialize NumericQuestion', () => {
    const question = new OpenQuestion('question', 'question.one.title');
    // roundtrip serialization
    const ser = question.save();
    const read = questionFromAny(ser);
    // should be same as source
    expect(read).toMatchQuestion(question);
  });
});
