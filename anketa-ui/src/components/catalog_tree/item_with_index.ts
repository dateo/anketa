import { type Item } from 'anketa-core';

export interface ItemWithIndex extends Item {
  treeIndex: number;
}
