import './audit_catalog';
import './default_catalog';
import { Group } from './group';
import { Translation } from './i18n/translation';
import { questionFromAny } from './item_factory';
import { QuestionType } from './base';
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
      id: 'q_id',
      type: 'Question',
      questionType: 'Open',
      title: 'title',
    };
    expect(itemFromAny(q).id).toBe('q_id');
  });

  test.each([
    ['q.id', 'not a valid id'],
    ['with space', 'not a valid id'],
    ['a'.repeat(37), 'too long'],
    ['', 'must not be empty'],
    [2, 'not a string'],
  ])('id %j is rejected', (id, reason) => {
    expect(() =>
      itemFromAny({ id, type: 'Question', questionType: 'Open', title: 'title' })
    ).toThrow(reason);
  });

  test('ids of children are checked and named by their path', () => {
    const group = (children: unknown[]): unknown => ({
      id: 'g',
      type: 'Group',
      title: 'G',
      children: [{ id: 'inner', type: 'Group', title: 'I', children }],
    });
    const q = (id: unknown): unknown => ({
      id,
      type: 'Question',
      questionType: 'Open',
      title: 'Q',
    });
    expect(() => itemFromAny(group([q('a b')]))).toThrow("inner.a b: 'a b' is not a valid id.");
    expect(() => itemFromAny(group([q('x'), q('y'), q('x')]))).toThrow("inner.x: duplicate id 'x'");
    expect(() => itemFromAny(group([q('x'), q('y')]))).not.toThrow();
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

  test('question references copy the question and keep their own fields', () => {
    const plain = questionFromAny({
      id: 'plain',
      type: 'Question',
      questionType: 'audit.degree_of_fulfulment',
    });
    expect(plain.id).toBe('plain');
    expect(plain.questionType).toBe(QuestionType.Likert);
    expect(plain.save().options).toBe('default.options.degree_of_fulfillment_6');

    const own = questionFromAny({
      id: 'own',
      type: 'Question',
      questionType: 'default.personal.email',
      title: 'Mail',
      required: false,
      fact: { value: 'a@b.c' },
      attributes: { ignored: true },
    });
    expect(own.id).toBe('own');
    expect(own.save().title).toBe('Mail');
    expect(own.required).toBe(false);
    expect(own.fact.raw).toBe('a@b.c');
    expect(own.attributes.size).toBe(0);
  });

  test.each(['nope.x', 'audit.nothing', 'default.personal'])(
    'an unresolvable reference %s is rejected',
    (questionType) => {
      expect(() => questionFromAny({ id: 'q', type: 'Question', questionType })).toThrow();
    }
  );

  test('a matrix holds only Likert questions', () => {
    const matrix = (child: object): unknown => ({
      id: 'm',
      type: 'Matrix',
      title: 'M',
      children: [child],
    });
    const likert = { id: 'l', type: 'Question', questionType: 'Likert', title: 'L', options: 'x' };
    expect(() => itemFromAny(matrix(likert))).not.toThrow();
    expect(() =>
      itemFromAny(matrix({ id: 'o', type: 'Question', questionType: 'Open', title: 'O' }))
    ).toThrow('o: only Likert questions can be in a Matrix');
    expect(() => itemFromAny(matrix({ id: 't', type: 'Text', title: 'T' }))).toThrow();
    const m = itemFromAny(matrix(likert)) as Group;
    expect(() => m.addChild(new OpenQuestion('o', 'O'))).toThrow();
  });
});
