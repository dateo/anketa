import { Catalog, itemFromAny, Translation, GlobalMessages,Group, OpenQuestion, ScaleQuestion, ScaleValidator } from './'
import { dump as ymlDump } from "js-yaml";

describe('testing Catalog ', () => {

  test('serialization', () => {
    GlobalMessages.setTranslations('catalog.test.title', [new Translation('en', 'Test Catalog'), new Translation('de', 'Testkatalog')])
    let catalog = new Catalog('test', 'catalog.test.title')

    let ser = catalog.save()
    let read = itemFromAny(ser)
    // should be same as source
    expect(read).toMatchObject(catalog)
  })


  test('complex serialization', () => {
    GlobalMessages.setTranslations('catalog.test.title', [new Translation('en', 'Test Catalog'), new Translation('de', 'Testkatalog')])
    GlobalMessages.setTranslations('catalog.test.personal.title', [new Translation('en', 'Personal Data'), new Translation('de', 'Persönliche Daten')])
    let catalog = new Catalog('test', 'catalog.test.title')
    let personal = new Group('personal', 'catalog.test.personal.title')
    let qName = new OpenQuestion('name', new Translation('en', 'Name'))
    personal.addChild(qName)
    let ageValidator = new ScaleValidator();
    ageValidator.min = 18
    ageValidator.max = 130
    let qAge = new ScaleQuestion('name', new Translation('en', 'Age'), ageValidator)
    personal.addChild(qAge)
    catalog.addChild(personal)
    let ser = catalog.save()
    console.log(JSON.stringify(ser))

    let msgSer = GlobalMessages.save()
    console.log(ymlDump(msgSer))
    console.log(ymlDump(ser))
    let read = itemFromAny(ser)
    // should be same as source
    expect(read).toMatchObject(catalog)
  })
})
