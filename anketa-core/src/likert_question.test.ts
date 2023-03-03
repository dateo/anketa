import { QuestionType, GlobalMessages, Translation, I18nContext, LikertQuestion, questionFromAny, LikertScale } from '.'

describe('testing LikertQuestion class ', () => {
  test('constructor', () => {
    GlobalMessages.setTranslations('question.one.title', [new Translation('en', 'Question One'), new Translation('de', 'Frage eins')])
    const question = new LikertQuestion('question', 'question.one.title', LikertScale.agreement_5)
    expect(question.questionType).toBe(QuestionType.Numeric)
    expect(`${question.title}`).toBe('Question One')
    let ctx = new I18nContext('de-DE')
    expect(ctx.render(question.title)).toBe('Frage eins')
    ctx = new I18nContext('en-US')
    expect(ctx.render(question.title)).toBe('Question One')
  })

  test('serialize LikertQuestion', () => {
    const question = new LikertQuestion('question', 'question.one.title', LikertScale.agreement_5)
    // roundtrip serialization
    const ser = question.save()
    const read = questionFromAny(ser)
    // should be same as source
    expect(read).toMatchObject(question)
  })
})
