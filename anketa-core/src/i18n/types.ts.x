import { type Moment } from 'moment'
import { type FactValue } from '../base'
import { type TextMessage } from './message'
import { type Value } from './value'

export interface I18nContext extends Map<string, Value> {
  locale: Intl.Locale
  numberFormat: Intl.NumberFormat
  numberGroupSeparator: string
  numberGroupSeparatorRe: RegExp
  numberFractionSeparator: string
  numberFractionSeparatorRe: RegExp
  listSeparator: string
  dateFormat: moment.Locale

  // checks if the argument matches the current language
  matchesLanguage: (t: TextMessage | FactValue | undefined) => boolean
  render: (t: TextMessage | FactValue | undefined) => string

  clear: () => void
  delete: (key: string) => boolean
  get: (key: string) => Value | undefined

  has: (key: string) => boolean
  set: (key: string, value: Value) => this
  normalizeNumberString: (val: string) => string
  parseInt: (val: string) => number

  parseFloat: (val: string) => number
  parseDate: (val: string) => Date
  parseMoment: (val: string) => Moment

  setNumber: (key: string, value: number | bigint) => this
  setPercent: (key: string, value: number | bigint) =>this
  setCurrency: (key: string, value: number | bigint, currency: string) => this

  get language (): string

  // see: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat
  formatNumber: (value: number | bigint, options?: Intl.NumberFormatOptions) => string
  formatDecimal: (value: number | bigint) => string
  formatPercent: (value: number | bigint) =>  string
  formatCurrency: (value: number | bigint, currency: string) => string
  // unimplemented map functions

}
