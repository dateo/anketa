import { HierarchyObject } from '../base';
import { catalogFromObject } from '../catalog_loader';
import { DateQuestion } from '../date_question';
import { DefaultCatalog } from '../default_catalog';
import { type Section } from '../group';
import { itemFromAny } from '../item_factory';
import { type QuestionObject } from '../question_object';
import { ExecutionContext } from './execution_context';

const catalog = (children: unknown[]): ReturnType<typeof catalogFromObject> =>
  catalogFromObject({ id: 'e', type: 'Catalog', title: 'e', children });

describe('testing Rendering ', () => {
  test('evaluation', () => {
    HierarchyObject.resolver = itemFromAny;
    const catalog = DefaultCatalog.instance.clone();
    catalog.item<DateQuestion>('personal.birthday')?.setFactValue(new Date('1/1/1980'));
    const ctx = new ExecutionContext(catalog);
    ctx.evaluate();
    expect(catalog.item<QuestionObject<any>>('personal.age')?.visible).toBe(true);
  });

  test('properties run in dependency order', () => {
    const c = catalog([
      { id: 'x', type: 'Question', questionType: 'Numeric', title: 'X', fact: { value: 1 } },
      { id: 'a', type: 'Question', questionType: 'Open', title: 'A', visible: '{b.visible}' },
      { id: 'b', type: 'Question', questionType: 'Open', title: 'B', visible: '{x.value > 0}' },
    ]);
    const ctx = new ExecutionContext(c);
    expect(c.item<QuestionObject<any>>('a')?.visible).toBe(true);
    c.item<QuestionObject<any>>('x')?.setFactValue(0);
    ctx.evaluate();
    expect(c.item<QuestionObject<any>>('b')?.visible).toBe(false);
    expect(c.item<QuestionObject<any>>('a')?.visible).toBe(false);
  });

  test('properties without a formula are known', () => {
    const c = catalog([
      {
        id: 'hidden',
        type: 'Question',
        questionType: 'Open',
        title: 'H',
        visible: false,
        required: false,
      },
      {
        id: 'q',
        type: 'Question',
        questionType: 'Open',
        title: 'Q',
        fact: '{hidden.visible || hidden.required ? "seen" : "not seen"}',
      },
    ]);
    new ExecutionContext(c);
    expect(c.item<QuestionObject<any>>('q')?.fact.raw).toBe('not seen');
  });

  test('property results are booleans; undefined and errors give the default', () => {
    const c = catalog([
      {
        id: 'q',
        type: 'Question',
        questionType: 'Open',
        title: 'Q',
        visible: '{"yes"}',
        required: '{nothing.here.value}',
        readonly: '{x.constructor}',
      },
      {
        id: 'z',
        type: 'Question',
        questionType: 'Open',
        title: 'Z',
        visible: '{0}',
        required: '{[]}',
        readonly: '{"x"}',
      },
      { id: 's', type: 'Section', title: 'S', navVisible: '{nothing.value}', expanded: '{""}' },
    ]);
    new ExecutionContext(c);
    const q = c.item<QuestionObject<any>>('q');
    const z = c.item<QuestionObject<any>>('z');
    expect([q?.visible, q?.required, q?.readonly]).toEqual([true, true, false]);
    expect([z?.visible, z?.required, z?.readonly]).toEqual([false, true, true]);
    const s = c.item<Section>('s');
    expect([s?.navVisible, s?.expanded]).toEqual([undefined, false]);
  });
});
