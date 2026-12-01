import { stringify as ymlDump } from 'yaml';
import { PATH_SEPARATOR } from './base/const';
import { CatalogObject } from './catalog_object';
import { DefaultCatalog } from './default_catalog';
import { MessageCollection } from './i18n/message_context';
import { Translation } from './i18n/translation';

import { isQuestion, type Hierarchical, HierarchyObjectMap } from './base';
import { ChangeAction } from './base/types';
import { itemFromAny } from './item_factory';
import { InMemoryStore } from './storage/inmemory_store';

describe('testing Catalog ', () => {
  test('serialization', () => {
    MessageCollection.Global.setTranslations('catalog.test.title', [
      new Translation('en', 'Test Catalog'),
      new Translation('de', 'Testkatalog'),
    ]);
    const catalog = new CatalogObject('test', 'catalog.test.title');

    const ser = catalog.save();
    const read = itemFromAny(ser);
    // should be same as source
    expect(read).toMatchItem(catalog);
  });

  test('complex serialization', () => {
    MessageCollection.Global.setTranslations(
      'catalog' + PATH_SEPARATOR + 'test' + PATH_SEPARATOR + 'title',
      [new Translation('en', 'Test Catalog'), new Translation('de', 'Testkatalog')]
    );
    MessageCollection.Global.setTranslations(
      'catalog' + PATH_SEPARATOR + 'test' + PATH_SEPARATOR + 'personal' + PATH_SEPARATOR + 'title',
      [new Translation('en', 'Personal Data'), new Translation('de', 'Persönliche Daten')]
    );
    const catalog = DefaultCatalog.instance;
    const ser = catalog.save();
    const read = itemFromAny(ser);
    const ser2 = read.save();
    // should be same as source
    expect(ser).toMatchObject(ser2);

    // default catalog
    console.log(ymlDump(DefaultCatalog.instance.save()));
  });

  test('catalog with storage', async () => {
    const store = new InMemoryStore();
    await store.open();

    let catalog = DefaultCatalog.instance.clone();
    let q = catalog.children.get('personal.name.firstname');
    expect(isQuestion(q)).toBeTruthy();
    if (isQuestion(q)) {
      q.setFactValue('TestUser');
      expect(q.fact.raw).toBe('TestUser');
    }
    await catalog.storeFacts(store);

    catalog = DefaultCatalog.instance.clone();
    q = catalog.children.get('personal.name.firstname');
    await catalog.loadFacts(store);
    expect(isQuestion(q)).toBeTruthy();
    if (isQuestion(q)) {
      expect(q.fact.raw).toBe('TestUser');
    }
  });

  test('catalog with auto storage', async () => {
    const store = new InMemoryStore();
    await store.open();

    const changeListener = (item: Hierarchical, action: ChangeAction): void => {
      console.log('ChangeListener:' + item.path + '[' + ChangeAction[action ?? 0] + ']');
    };

    let catalog = DefaultCatalog.instance.clone();

    catalog.children.forAny((value, key) => {
      let count = 0;
      if (
        Object.prototype.hasOwnProperty.call(value, 'onChangeSubscriptions') &&
        (value as any)['onChangeSubscriptions']
      ) {
        count += (value as any)['onChangeSubscriptions'].size;
      }
      if (Object.prototype.hasOwnProperty.call(value, 'children') && (value as any)['children']) {
        const children = (value as any)['children'] as HierarchyObjectMap;
        if (
          Object.prototype.hasOwnProperty.call(children, 'onChangeSubscriptions') &&
          (children as any)['onChangeSubscriptions']
        ) {
          count += (children as any)['onChangeSubscriptions'].size;
        }
        count += (value as any)['children'].size;
      }
      console.log(key, count);
    });
    const children = (catalog as any)['children'] as HierarchyObjectMap;
    if (
      Object.prototype.hasOwnProperty.call(children, 'onChangeSubscriptions') &&
      (children as any)['onChangeSubscriptions']
    ) {
      console.log(catalog.id, (children as any)['onChangeSubscriptions'].size);
    }

    catalog.children.addChangeListener(changeListener);

    catalog.store = store;
    let q = catalog.children.get('personal.name.firstname');
    expect(isQuestion(q)).toBeTruthy();
    if (isQuestion(q)) {
      q.setFactValue('TestUser');
      expect(q.fact.raw).toBe('TestUser');
    }

    catalog = DefaultCatalog.instance.clone();
    catalog.children.addChangeListener(changeListener);
    catalog.store = store;
    q = catalog.children.get('personal.name.firstname');
    await catalog.loadFacts(store);
    expect(isQuestion(q)).toBeTruthy();
    if (isQuestion(q)) {
      expect(q.fact.raw).toBe('TestUser');
    }
  });
});
