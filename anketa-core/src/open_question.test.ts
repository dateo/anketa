import { OpenQuestion, QuestionType, GlobalMessages, Translation } from './'

describe('testing OpenQuestion class ', () => {
  test('constructor', () => {
    GlobalMessages.setTranslations('question.one.title', [new Translation('en', 'Question One'), new Translation('de', 'Frafe eins')])
    const question = new OpenQuestion('question', 'question.one.title')
    expect(question.questionType).toBe(QuestionType.Open)
    expect(`${question.title}`).toBe('Question One')
  })
})
