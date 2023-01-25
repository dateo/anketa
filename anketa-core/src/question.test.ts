import { OpenQuestion, ItemType, QuestionType, Question } from './'

describe('testing questions class ', () => {
  test('constructor', () => {
    const question = new OpenQuestion('question', 'question.long')
    expect(question.type).toBe(ItemType.Question)
    expect(question.questionType).toBe(QuestionType.Open)
  })


})
