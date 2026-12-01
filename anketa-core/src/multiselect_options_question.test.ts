import { QuestionType } from './base';
import { DefaultCatalog } from './default_catalog';
import { questionFromAny } from './item_factory';
import { MultiSelectOptionsQuestion } from './multiselect_options_question';
import { ExecutionContext } from './runtime/execution_context';
import { OptionsValidator } from './validation/options_validator';

describe('testing MultiSelectOptionsQuestion class', () => {
  const ctx = new ExecutionContext(DefaultCatalog.instance);
  const create = (): MultiSelectOptionsQuestion =>
    new MultiSelectOptionsQuestion('question', 'question/title', OptionsValidator.options_yes_no);

  test('constructor', () => {
    const question = create();
    expect(question.questionType).toBe(QuestionType.MultiSelectOptions);
    expect(question.optionsValidator.multipleChoice).toBe(true);
  });

  test('several selected options are valid', () => {
    const question = create();
    question.setFactValues(['yes', 'no']);
    expect(question.fact.raw).toEqual(['yes', 'no']);
    expect(question.optionsValidator.validate(ctx, question.fact).valid).toBe(true);
  });

  test('an unknown option is invalid', () => {
    const question = create();
    question.setFactValues(['yes', 'maybe']);
    expect(question.optionsValidator.validate(ctx, question.fact).valid).toBe(false);
  });

  test('suggestOnly follows its argument', () => {
    const question = create();
    question.setSuggestOnly(true);
    expect(question.optionsValidator.suggestOnly).toBe(true);
    question.setSuggestOnly(false);
    expect(question.optionsValidator.suggestOnly).toBe(false);
  });

  test('serialization round trip', () => {
    const question = create();
    const read = questionFromAny(question.save());
    expect(read).toBeInstanceOf(MultiSelectOptionsQuestion);
    expect(read.save()).toEqual(question.save());
  });
});
