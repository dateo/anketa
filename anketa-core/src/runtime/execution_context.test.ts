/* eslint-disable */

import { HierarchyObject } from '../base';
import { DateQuestion } from '../date_question';
import { DefaultCatalog } from '../default_catalog';
import { itemFromAny } from '../item_factory';
import { ExecutionContext } from './execution_context';

describe('testing Rendering ', () => {
  test('evaluation', () => {
    HierarchyObject.resolver = itemFromAny;
    const catalog = DefaultCatalog.instance.clone();
    catalog.item<DateQuestion>('personal.birthday')?.setFactValue(new Date('1/1/1980'));
    const ctx = new ExecutionContext(catalog);
    ctx.evaluate();
    console.log(ctx);
  });
});
