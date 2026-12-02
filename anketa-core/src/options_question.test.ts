import { QuestionType } from './base';
import { I18nContext, MessageCollection } from './i18n/message_context';
import { Translation } from './i18n/translation';
import { questionFromAny } from './item_factory';
import { OptionsQuestion } from './options_question';
import { ExecutionContext } from './runtime/execution_context';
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

  test('inline option maps are read, validated and saved', () => {
    const q = questionFromAny({
      id: 'q',
      type: 'Question',
      questionType: 'Options',
      title: 'Q',
      options: { a: 'A', b: { de: 'Be' } },
    });
    const ctx = new ExecutionContext();
    expect([...(q as OptionsQuestion).getOptions(ctx).keys()]).toEqual(['a', 'b']);
    q.setFactValue('b');
    expect(q.validate(ctx).diagnostics.length).toBe(0);
    q.setFactValue('c');
    expect(q.validate(ctx).diagnostics.length).toBe(1);
    expect(q.save().options).toEqual({ a: 'A', b: { de: 'Be' } });
    expect(q.save().validator).toEqual({ type: 'Options', options: { a: 'A', b: { de: 'Be' } } });
  });

  test('an options question without options has no valid option', () => {
    const q = questionFromAny({ id: 'q', type: 'Question', questionType: 'Options', title: 'Q' });
    const ctx = new ExecutionContext();
    expect((q as OptionsQuestion).getOptions(ctx).size).toBe(0);
    q.setFactValue('yes');
    expect(q.validate(ctx).diagnostics.length).toBe(1);
  });
});
