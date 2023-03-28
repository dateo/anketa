import { ComplexQuestion, GlobalMessages, Translation, questionFromAny } from '.'

describe('testing ComplexQuestion class ', () => {
  test('constructor', () => {
    GlobalMessages.setTranslations('question.one.title', [new Translation('en', 'User'), new Translation('de', 'Benutzer')])
    const question = new ComplexQuestion('question', 'question.one.title', 'User')
    expect(question.complexType).toBe('User')
    expect(() => {
      new ComplexQuestion('question', 'question.one.title', 'InvalidComplexType')
    }).toThrow()
  })

  test('serialize NumericQuestion', () => {
    const question = new ComplexQuestion('question', 'question.one.title', 'User')
    question.newValue({ id: "czeumer", firstname: "Carsten", lastname: "Zeumer"})
    // roundtrip serialization
    const ser = question.save()
    console.log("SER", JSON.stringify(ser))
    const read = questionFromAny(ser)
    console.log("READ", JSON.stringify(read.save()))
    // should be same as source
    expect(read).toMatchObject(question)
  })
})
