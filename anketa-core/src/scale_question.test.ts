import { QuestionType } from './base';
import { MessageCollection, Translation } from './i18n';
import { questionFromAny } from './item_factory';
import { ScaleQuestion } from './scale_question';
import { NumericValidator } from './validation';

describe('testing ScaleQuestion class ', () => {
  test('constructor', () => {
    MessageCollection.Global.setTranslations('question/one/title', [
      new Translation('en', 'Question One'),
      new Translation('de', 'Frage eins'),
    ]);
    const val = new NumericValidator();
    val.min = 10;
    val.max = 20;
    const question = new ScaleQuestion('question', 'question/one/title', val);
    expect(question.questionType).toBe(QuestionType.Scale);
    expect(question.validator.min).toBe(10);
    expect(question.validator.max).toBe(20);
  });

  test('serialize ScaleQuestion', () => {
    const question = new ScaleQuestion('question', 'question/one/title');
    // roundtrip serialization
    const ser = question.save();
    const read = questionFromAny(ser);
    // should be same as source
    expect(read).toMatchQuestion(question);
  });
});
