import { dump as ymlDump } from 'js-yaml'
import { PATH_SEPARATOR } from './base/const'
import { CatalogObject } from './catalog_object'
import { DefaultCatalog } from './default_catalog'
import { MessageCollection } from './i18n/message_context'
import { Translation } from './i18n/translation'

import { itemFromAny } from './item_factory'

describe('testing Catalog ', () => {
  test('serialization', () => {
    MessageCollection.Global.setTranslations('catalog.test.title', [new Translation('en', 'Test Catalog'), new Translation('de', 'Testkatalog')])
    const catalog = new CatalogObject('test', 'catalog.test.title')

    const ser = catalog.save()
    const read = itemFromAny(ser)
    // should be same as source
    expect(read).toMatchObject(catalog)
  })

  test('complex serialization', () => {
    MessageCollection.Global.setTranslations('catalog' + PATH_SEPARATOR + 'test' + PATH_SEPARATOR + 'title', [new Translation('en', 'Test Catalog'), new Translation('de', 'Testkatalog')])
    MessageCollection.Global.setTranslations('catalog' + PATH_SEPARATOR + 'test' + PATH_SEPARATOR + 'personal' + PATH_SEPARATOR + 'title', [new Translation('en', 'Personal Data'), new Translation('de', 'Persönliche Daten')])
    const catalog = DefaultCatalog.instance
    const ser = catalog.save()
    const read = itemFromAny(ser)
    const ser2 = read.save()
    // should be same as source
    expect(ser).toMatchObject(ser2)

    // default catalog
    console.log(ymlDump(DefaultCatalog.instance.save()))
  })
})
