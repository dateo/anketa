import { OptionsQuestion, QuestionType, GlobalMessages, Translation, I18nContext, questionFromAny, OptionsValidator } from '.'

describe('testing OptionsQuestion class ', () => {
  test('constructor', () => {
    GlobalMessages.setTranslations('question/one/title', [new Translation('en', 'Question One'), new Translation('de', 'Frage eins')])
    const question = new OptionsQuestion('question', 'question/one/title', OptionsValidator.options_yes_no)
    expect(question.questionType).toBe(QuestionType.Options)
    // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
    expect(`${question.title}`).toBe('Question One')
    let ctx = new I18nContext('de-DE')
    expect(ctx.render(question.title)).toBe('Frage eins')
    ctx = new I18nContext('en-US')
    expect(ctx.render(question.title)).toBe('Question One')
  })

  test('serialize NumericQuestion', () => {
    const question = new OptionsQuestion('question', 'question/one/title', OptionsValidator.options_yes_no)
    // roundtrip serialization
    const ser = question.save()
    const read = questionFromAny(ser)
    // should be same as source
    expect(read).toMatchObject(question)
  })
})
