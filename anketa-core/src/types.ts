import { type Item } from './base/types';
import { type Storage } from './storage';

// https://www.marquette.edu/student-affairs/assessment-likert-scales.php

export interface Catalog extends Item {
  clone: () => Catalog;
  get store(): Storage | undefined;
  set store(storage: Storage | undefined);
}
