import { Catalog, itemFromAny, Translation, GlobalMessages } from './'
import { dump as ymlDump } from 'js-yaml'
import { PATH_SEPARATOR } from './base/hierarchy_item_collection'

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
    GlobalMessages.setTranslations('catalog' + PATH_SEPARATOR + 'test' + PATH_SEPARATOR + 'title', [new Translation('en', 'Test Catalog'), new Translation('de', 'Testkatalog')])
    GlobalMessages.setTranslations('catalog' + PATH_SEPARATOR + 'test' + PATH_SEPARATOR + 'personal' + PATH_SEPARATOR + 'title', [new Translation('en', 'Personal Data'), new Translation('de', 'Persönliche Daten')])
    const catalog = Catalog.default
    const ser = catalog.save()
    const read = itemFromAny(ser)
    const ser2 = read.save()
    // should be same as source
    expect(ser).toMatchObject(ser2)

    // default catalog
    console.log(ymlDump(Catalog.default.save()))
  })
})
