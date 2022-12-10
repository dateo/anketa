import { OpenQuestion, ItemType, QuestionType, Question } from './'

describe('testing questions class ', () => {
  test('constructor', () => {
    const question = new OpenQuestion('question', 'question.long')
    expect(question.type).toBe(ItemType.Question)
    expect(question.questionType).toBe(QuestionType.Open)
  })

  test('sertialization', () => {
    let wrong = {
      id: "test",
      type: "Question",
      title: "test",
    };
    let q = new OpenQuestion('question', 'question.long');
    expect(() => (q.read(wrong))).toThrow();

    let test = {
      id: "test",
      type: "Question",
      title: "test",
      questionType: 0
    };
    q.read(test)
    expect(q.questionType).toBe(QuestionType.Dichomotous);
  });

})
