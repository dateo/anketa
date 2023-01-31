import { Catalog, itemFromAny, Translation, GlobalMessages, Group, OpenQuestion, ScaleQuestion, ScaleValidator } from './'
import { dump as ymlDump } from 'js-yaml'

describe('testing Catalog ', () => {
  test('serialization', () => {
    GlobalMessages.setTranslations('catalog.test.title', [new Translation('en', 'Test Catalog'), new Translation('de', 'Testkatalog')])
    const catalog = new Catalog('test', 'catalog.test.title')

    const ser = catalog.save()
    const read = itemFromAny(ser)
    // should be same as source
    expect(read).toMatchObject(catalog)
  })

  test('complex serialization', () => {
    GlobalMessages.setTranslations('catalog.test.title', [new Translation('en', 'Test Catalog'), new Translation('de', 'Testkatalog')])
    GlobalMessages.setTranslations('catalog.test.personal.title', [new Translation('en', 'Personal Data'), new Translation('de', 'Persönliche Daten')])
    const catalog = new Catalog('test', 'catalog.test.title')
    const personal = new Group('personal', 'catalog.test.personal.title')
    const qName = new OpenQuestion('name', new Translation('en', 'Name'))
    personal.addChild(qName)
    const ageValidator = new ScaleValidator()
    ageValidator.min = 18
    ageValidator.max = 130
    const qAge = new ScaleQuestion('name', new Translation('en', 'Age'), ageValidator)
    personal.addChild(qAge)
    catalog.addChild(personal)
    const ser = catalog.save()
    const read = itemFromAny(ser)
    const ser2 = read.save()
    // should be same as source
    expect(ser).toMatchObject(ser2)

    // default catalog
    console.log(ymlDump(Catalog.default.save()))
  })
})
