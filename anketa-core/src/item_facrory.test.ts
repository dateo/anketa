import { Group } from './group';
import { Translation } from './i18n/translation';
import { questionFromAny } from './item_factory';
import { OpenQuestion } from './open_question';

import { itemFromAny } from './item_factory';

describe('testing ItemFactory ', () => {
  test('invalid question id should be rejected', () => {
    expect(() => {
      const q = {};
      questionFromAny(q);
    }).toThrow();
  });

  test('invalid item id should be rejected', () => {
    expect(() => {
      const q = {};
      itemFromAny(q);
    }).toThrow();
  });

  test('invalid item type should be rejected', () => {
    expect(() => {
      const q = {
        type: 'invalid',
      };
      itemFromAny(q);
    }).toThrow();
  });

  test('invalid payload  Question should be rejected', () => {
    expect(() => {
      const q = {
        type: 'Question',
      };
      itemFromAny(q);
    }).toThrow();
  });
  test('invalid Group payload should be rejected', () => {
    expect(() => {
      const q = {
        type: 'Group',
      };
      itemFromAny(q);
    }).toThrow();
  });

  test('invalid Catalog payload should be rejected', () => {
    expect(() => {
      const q = {
        type: 'Catalog',
      };
      itemFromAny(q);
    }).toThrow();
  });

  test('from string', () => {
    const q = {
      id: 'q.id',
      type: 'Question',
      questionType: 'Open',
      title: 'title',
    };
    itemFromAny(q);
  });

  test('serialize', () => {
    const group = new Group('group', 'test');
    const child = new OpenQuestion('child', 'child');
    child.attributes.set('attr', 'attrval');
    group.addChild(child);

    const child2 = new OpenQuestion('child2', new Translation('en', 'some test'));
    child2.attributes.set('attr2', 'attrval2');
    group.addChild(child2);

    // roundtrip serialization
    const ser = group.save();
    const read = itemFromAny(ser);
    const ser2 = read.save();
    expect(ser2).toEqual(ser);
    // should be same as source
    expect(group).toMatchItem(read as Group);
    expect(read).toMatchItem(group);
  });
});
