import { QuestionType } from './base';
import { I18nContext, MessageCollection } from './i18n/message_context';
import { Translation } from './i18n/translation';
import { questionFromAny } from './item_factory';
import { OptionsQuestion } from './options_question';
import { OptionsValidator } from './validation/options_validator';

describe('testing OptionsQuestion class ', () => {
  test('constructor', () => {
    MessageCollection.Global.setTranslations('question/one/title', [
      new Translation('en', 'Question One'),
      new Translation('de', 'Frage eins'),
    ]);
    const question = new OptionsQuestion(
      'question',
      'question/one/title',
      OptionsValidator.options_yes_no
    );
    expect(question.questionType).toBe(QuestionType.Options);
    // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
    expect(`${question.title}`).toBe('Question One');
    let ctx = new I18nContext('de-DE');
    expect(ctx.render(question.title)).toBe('Frage eins');
    ctx = new I18nContext('en-US');
    expect(ctx.render(question.title)).toBe('Question One');
  });

  test('serialize NumericQuestion', () => {
    const question = new OptionsQuestion(
      'question',
      'question/one/title',
      OptionsValidator.options_yes_no
    );
    // roundtrip serialization
    const ser = question.save();
    const read = questionFromAny(ser);
    // should be same as source
    read.fact.onChangeSubscriptions = question.fact.onChangeSubscriptions;
    expect(read).toMatchQuestion(question);
  });
});

describe('stored answers with legacy option keys', () => {
  test('em dash keys are migrated on load', () => {
    const question = new OptionsQuestion(
      'question',
      'question/one/title',
      OptionsValidator.options_yes_no
    );
    expect(question.migrateStoredValue('ceo—chief_executive_officer')).toBe(
      'ceo-chief_executive_officer'
    );
    expect(question.migrateStoredValue(3)).toBe(3);
  });
});
