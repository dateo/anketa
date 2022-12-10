import { OpenQuestion, QuestionType, GlobalMessages, Translation, I18nContext } from './'

describe('testing OpenQuestion class ', () => {
  test('constructor', () => {
    GlobalMessages.setTranslations('question.one.title', [new Translation('en', 'Question One'), new Translation('de', 'Frage eins')])
    const question = new OpenQuestion('question', 'question.one.title')
    expect(question.questionType).toBe(QuestionType.Open)
    expect(`${question.title}`).toBe('Question One')
    let ctx = new I18nContext('de-DE')
    expect(ctx.render(question.title)).toBe('Frage eins')
    ctx = new I18nContext('en-US')
    expect(ctx.render(question.title)).toBe('Question One')
  })
})
