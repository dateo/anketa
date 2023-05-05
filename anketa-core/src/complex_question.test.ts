import { ComplexFactory } from './base'
import { User } from './complex/user'
import { ComplexQuestion } from './complex_question'
import { MessageCollection } from './i18n/message_context'
import { Translation } from './i18n/translation'
import { questionFromAny } from './item_factory'

describe('testing ComplexQuestion class ', () => {
  test('constructor', () => {
    ComplexFactory.registerClass({ name: 'User', Constructor: User as new (init?: any) => User, form: User.getForm })
    MessageCollection.Global.setTranslations('question.one.title', [new Translation('en', 'User'), new Translation('de', 'Benutzer')])
    const question = new ComplexQuestion('question', 'question.one.title', 'User')
    expect(question.complexType).toBe('User')
    expect(() => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const ignore = new ComplexQuestion('question', 'question.one.title', 'InvalidComplexType')
    }).toThrow()
  })

  test('serialize NumericQuestion', () => {
    ComplexFactory.registerClass({ name: 'User', Constructor: User as new (init?: any) => User, form: User.getForm })
    const question = new ComplexQuestion('question', 'question.one.title', 'User')
    question.newValue({ id: 'czeumer', firstname: 'Carsten', lastname: 'Zeumer' })
    // roundtrip serialization
    const ser = question.save()
    console.log('SER', JSON.stringify(ser))
    const read = questionFromAny(ser)
    console.log('READ', JSON.stringify(read.save()))
    // should be same as source
    expect(read).toMatchObject(question)
  })
})
