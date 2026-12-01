import { ItemType, QuestionType, ValidatorType } from './base';
import { questionFromAny } from './item_factory';
import { OpenQuestion } from './open_question';
import { isEmptyAnswer, type QuestionObject } from './question_object';
import { ExecutionContext } from './runtime/execution_context';
import { ScaleValidator } from './validation';

describe('testing questions class ', () => {
  test('constructor', () => {
    const question = new OpenQuestion('question', 'question.long');
    expect(question.type).toBe(ItemType.Question);
    expect(question.questionType).toBe(QuestionType.Open);
  });

  test.each([0, false, '', 'x', 5])('save keeps the fact value %j', (value) => {
    const q = questionFromAny({
      id: 'q',
      type: 'Question',
      questionType: 'Open',
      title: 'Q',
      fact: { value, timestamp: 7 },
    });
    expect(q.save().fact).toEqual({ value, timestamp: 7 });
    expect(questionFromAny(q.save()).fact.raw).toBe(value);
  });

  test('save leaves out an undefined fact', () => {
    const q = new OpenQuestion('q', 'Q');
    expect(q.save().fact).toBeUndefined();
    q.setFactValue('');
    expect(q.save().fact).toEqual({ value: '', timestamp: q.fact.timestamp });
    q.setFactValue(undefined);
    expect(q.save().fact).toBeUndefined();
  });

  test('the validator of a question without one depends on its type', () => {
    const q = (questionType: string, extra: object = {}): QuestionObject<any> =>
      questionFromAny({ id: 'q', type: 'Question', questionType, title: 'Q', ...extra });
    const typeOf = (question: QuestionObject<any>): string | undefined =>
      question.validator === undefined ? undefined : ValidatorType[question.validator.type];
    expect(typeOf(q('Open'))).toBe('Text');
    expect(typeOf(q('Comment'))).toBe('Text');
    expect(
      typeOf(
        q('Suggestions', {
          options: 'default.titles',
          validator: { type: 'Options', options: 'default.titles' },
        })
      )
    ).toBe('Text');
    expect(typeOf(q('Numeric'))).toBe('Numeric');
    expect(typeOf(q('Date'))).toBe('Date');
    expect(typeOf(q('Options', { options: 'options.yes_no' }))).toBe('Options');
    expect(typeOf(q('Likert', { options: 'options.yes_no' }))).toBe('Options');
    expect(typeOf(q('MultiSelectOptions', { options: 'options.yes_no' }))).toBe('Options');
    expect(typeOf(q('List'))).toBeUndefined();
    expect(typeOf(q('Complex'))).toBeUndefined();
    expect(typeOf(q('List', { validator: { type: 'Numeric' } }))).toBe('Numeric');
    const scale = q('Scale', { step: 5 });
    expect(scale.validator).toBeInstanceOf(ScaleValidator);
    expect((scale.validator as ScaleValidator).step).toBe(5);
    expect(scale.save().validator).toBeUndefined();
  });

  test('empty answers give one required error, hidden questions none', () => {
    const ctx = new ExecutionContext();
    const codes = (q: QuestionObject<any>): string[] =>
      q.validate(ctx).diagnostics.map((d) => String(d.summary));
    const q = (extra: object): QuestionObject<any> =>
      questionFromAny({
        id: 'q',
        type: 'Question',
        questionType: 'Open',
        title: 'Q',
        validator: { type: 'Text', minLength: 3 },
        ...extra,
      });
    const req = q({});
    for (const empty of [undefined, null, '  ', []]) {
      req.setFactValue(empty as any);
      expect(codes(req)).toEqual(['default/validators/required']);
    }
    req.setFactValue('ab');
    expect(codes(req)).toEqual(['default/validators/text/errors/to_short']);
    const opt = q({ required: false });
    opt.setFactValue(' ');
    expect(codes(opt)).toEqual([]);
    const hidden = q({ visible: false });
    expect(codes(hidden)).toEqual([]);
    hidden.setFactValue('ab');
    expect(codes(hidden)).toEqual([]);
    expect(isEmptyAnswer(0)).toBe(false);
    expect(isEmptyAnswer(false)).toBe(false);
  });
});
