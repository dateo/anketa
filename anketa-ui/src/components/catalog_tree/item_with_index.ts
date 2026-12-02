import { type Item } from '@dateo/anketa-core';

export interface ItemWithIndex extends Item {
  treeIndex: number;
}
