import { type Item } from './base/types'

// https://www.marquette.edu/student-affairs/assessment-likert-scales.php

export interface Catalog extends Item {
  clone: () => Catalog
}
