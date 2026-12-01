/* eslint-disable no-new */

import { ItemType } from './base';
import { CatalogObject } from './catalog_object';
import { Group } from './group';
import { OpenQuestion } from './open_question';

describe('testing Item class ', () => {
  test('empty id should be rejected', () => {
    expect(() => {
      new OpenQuestion('', 'title');
    }).toThrow();
  });
  test('invalid title path should be rejected', () => {
    expect(() => {
      new OpenQuestion('open1', '.title.');
    }).toThrow();
  });

  test('title setter', () => {
    const item = new OpenQuestion('item', 'title');
    expect(item.title).toBe('title');
    item.title = 'newTitle';
    expect(item.title).toBe('newTitle');
  });

  test('constructors', () => {
    let item = new OpenQuestion('item', 'title');
    expect(item.id).toBe('item');
    expect(item.title.toString()).toEqual('title');
    expect(item.type).toBe(ItemType.Question);

    item = new OpenQuestion('item', 'title');
    expect(item.id).toBe('item');
    expect(item.title.toString()).toEqual('title');
    expect(item.type).toBe(ItemType.Question);
  });

  test('remove child', () => {
    const item = new OpenQuestion('test', 'test');
    let child = new OpenQuestion('child', 'child');
    expect(() => {
      item.removeChild(child);
    }).toThrow();
    child.parent = item;
    expect(() => {
      item.removeChild(child);
    }).toThrow();

    child = new OpenQuestion('child', 'child');
    item.addChild(child);

    expect(item.containsChild(child)).toBe(true);
    expect(item.containsChild(child.id)).toBe(true);
    expect(item.containsChild('dope')).toBe(false);
    expect(() => {
      item.removeChild('dope');
    }).toThrow();
    item.removeChild(child);
  });

  test('double assing child', () => {
    const item = new CatalogObject('test', 'test');
    const parent = new Group('parent', 'parent');
    const child = new OpenQuestion('child', 'child');
    parent.addChild(child);
    expect(() => {
      item.addChild(child);
    }).toThrow();
  });
  test('assing child', () => {
    const item = new Group('test', 'test');
    const child = new OpenQuestion('child', 'child');
    expect(() => {
      item.addChild(child);
    });
  });
});
