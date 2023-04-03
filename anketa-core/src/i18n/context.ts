import moment, { type Moment } from 'moment'
import { type FactValue } from '../base/fact'
import { DEFAULT_LANGUAGE, GlobalMessages, Message, type TextMessage, Translation, type Value } from './'

// see https://github.com/moment/moment/tree/develop/locale
import 'moment/locale/fr'
import 'moment/locale/de'
import 'moment/locale/pt'
import 'moment/locale/es'
import 'moment/locale/pl'
import 'moment/locale/ru'
import 'moment/locale/nl'

import 'moment/locale/en-gb'
import 'moment/locale/de-ch'
import 'moment/locale/de-at'
import { matchesLanguage } from './text_message'

export class I18nContext implements Map<string, Value> {
  _locale!: Intl.Locale
  numberFormat!: Intl.NumberFormat
  numberGroupSeparator: string = ','
  numberGroupSeparatorRe: RegExp = /,/g
  numberFractionSeparator: string = '.'
  numberFractionSeparatorRe: RegExp = /\./g
  listSeparator: string = ','
  dateFormat!: moment.Locale

  view: any = {}
  size: number = 0
  static fallbackLocale: Intl.Locale = new Intl.Locale('en-US')
  static Global: I18nContext = new I18nContext(new Intl.Locale('en-US'))

  constructor (locale?: Intl.Locale | string | undefined) {
    if (locale === undefined) {
      locale = I18nContext.fallbackLocale
    }
    if (typeof locale === 'string') {
      locale = new Intl.Locale(locale)
    }
    this.locale = locale
  }

  set locale (locale: Intl.Locale) {
    this._locale = locale
    this.numberFormat = new Intl.NumberFormat(locale.baseName)
    const parts = this.numberFormat.formatToParts(10000.12)
    parts.forEach((part: Intl.NumberFormatPart) => {
      if (part.type === 'group') {
        this.numberGroupSeparator = part.value
        this.numberGroupSeparatorRe = this.sepRegex(part.value)
      } else if (part.type === 'decimal') {
        this.numberFractionSeparator = part.value
        this.numberFractionSeparatorRe = this.sepRegex(part.value)
      }
    })

    const list = ['a', 'b']; let str
    if (list.toLocaleString !== undefined) {
      str = list.toLocaleString()
      if (str.indexOf(';') > 0 && !str.includes(',')) {
        this.listSeparator = ';'
      }
    }
    this.dateFormat = moment.localeData([this.locale.baseName, this.language] as string[])
  }

  get locale (): Intl.Locale {
    return this._locale
  }

  private sepRegex (val: string): RegExp {
    if ('[\\^$.|?*+()'.includes(val)) {
      val = '\\' + val
    }
    return new RegExp(val, 'g')
  }

  // checks if the argument matches the current language
  matchesLanguage (t: TextMessage | FactValue | undefined): boolean {
    if (t === undefined) {
      return false
    }
    if ((t instanceof Translation) || (t instanceof Message)) {
      return matchesLanguage(t, this.locale.language ?? 'unknown', true)
    }
    return false
  }

  render (t: TextMessage | FactValue | undefined): string {
    if (t === undefined) {
      return ''
    }
    if (typeof (t) === 'string') {
      const msg = GlobalMessages.get(t)
      if (msg !== undefined) {
        t = msg
      } else {
        return t
      }
    }

    if (t === undefined) {
      return ''
    }

    if (typeof (t) === 'number') {
      if (Number.isNaN(t)) {
        return 'NaN'
      }
      if (Number.isInteger(t)) {
        return (Math.trunc(t).toLocaleString(this.locale.baseName))
      }
      return (t.toLocaleString(this.locale.baseName))
    }

    if (t instanceof Date) {
      return moment(t).format(this.dateFormat.longDateFormat('L'))
    }

    if (t instanceof Message) {
      return t.render(this)
    } else if (t instanceof Translation) {
      return t.message
    } else if (Array.isArray(t)) {
      if (t.length === 0) {
        return ''
      }
      const result: string[] = new Array<string>()
      let translation: Translation | undefined
      for (let i = 0; i < t.length; i++) {
        const item = t[i]
        if (item instanceof Translation) {
          if (translation === undefined) {
            translation = item
          }
          if (item.language === this.language) {
            return item.message
          } else if ((item.language === DEFAULT_LANGUAGE)) {
            translation = item
          }
        }
        result.push(this.render(item))
      }
      if (translation !== undefined) {
        return translation.message
      }
      return result.join(this.listSeparator + ' ')
    }

    if (I18nContext.Global === this) {
      if (typeof t.toString === 'function') {
        return t.toString()
      }
      return String(t)
    }
    return `${I18nContext.Global.render(t)}`
  }

  [Symbol.toStringTag]: string = 'AnketaI18nContext'

  clear (): void {
    this.view = {}
    this.size = 0
  }

  delete (key: string): boolean {
    if (Object.prototype.hasOwnProperty.call(this.view, key)) {
      /* eslint-disable @typescript-eslint/no-dynamic-delete */
      delete this.view[key]
      /* eslint-enable @typescript-eslint/no-dynamic-delete */
      this.size--
      return true
    }
    return false
  }

  forEach (callbackfn: (value: Value, key: string, map: Map<string, Value>) => void, thisArg?: any): void {
    const map = new Map<string, Value>()
    for (const key in this.view) {
      map.set(key, this.view[key])
    }
    map.forEach(callbackfn)
  }

  get (key: string): Value | undefined {
    if (Object.prototype.hasOwnProperty.call(this.view, key)) {
      return this.view[key]
    }
    return undefined
  }

  has (key: string): boolean {
    return Object.prototype.hasOwnProperty.call(this.view, key)
  }

  set (key: string, value: Value): this {
    if (!Object.prototype.hasOwnProperty.call(this.view, key)) {
      this.size++
    }
    this.view[key] = value
    return this
  }

  normalizeNumberString (val: string): string {
    if ((val === undefined) || (val === 'NaN')) {
      return val
    }
    if (this.numberGroupSeparator !== '') {
      val = val.replace(this.numberGroupSeparatorRe, '')
    }
    if (this.numberFractionSeparator !== '.') {
      val = val.replace(this.numberFractionSeparatorRe, '.')
    }
    return val
  }

  parseInt (val: string): number {
    val = this.normalizeNumberString(val)
    return parseInt(val)
  }

  parseFloat (val: string): number {
    val = this.normalizeNumberString(val)
    return parseFloat(val)
  }

  parseDate (val: string): Date {
    return this.parseMoment(val).toDate()
  }

  parseMoment (val: string): Moment {
    return moment(val, 'L', this.locale.baseName)
  }

  setNumber (key: string, value: number | bigint): this {
    if (!Object.prototype.hasOwnProperty.call(this.view, key)) {
      this.size++
    }
    this.view[key] = (raw?: boolean) => {
      return raw === true ? value : this.formatDecimal(value)
    }
    return this
  }

  setPercent (key: string, value: number | bigint): this {
    if (!Object.prototype.hasOwnProperty.call(this.view, key)) {
      this.size++
    }
    this.view[key] = (raw?: boolean) => {
      return raw === true ? value : this.formatPercent(value)
    }
    return this
  }

  setCurrency (key: string, value: number | bigint, currency: string): this {
    if (!Object.prototype.hasOwnProperty.call(this.view, key)) {
      this.size++
    }
    this.view[key] = (raw?: boolean) => {
      return raw === true ? value : this.formatCurrency(value, currency)
    }
    return this
  }

  get language (): string {
    const lng = typeof (this.locale.language) === 'string' ? this.locale.language : DEFAULT_LANGUAGE
    return lng.split('-')[0].toLowerCase()
  }

  // see: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat
  formatNumber (value: number | bigint, options?: Intl.NumberFormatOptions): string {
    if (options === undefined) {
      options = {
        useGrouping: true,
        style: 'decimal'
      }
    }
    if (typeof (options.style) !== 'string') {
      options.useGrouping = true
      options.style = 'decimal'
    }
    return Intl.NumberFormat([this.locale.baseName + '', I18nContext.fallbackLocale.baseName + ''], options).format(value)
  }

  formatDecimal (value: number | bigint): string {
    const options: Intl.NumberFormatOptions = {
      useGrouping: true,
      style: 'decimal'
    }
    if (!Number.isInteger(value)) {
      options.minimumFractionDigits = 2
    }
    return this.formatNumber(value, options)
  }

  formatPercent (value: number | bigint): string {
    const options: Intl.NumberFormatOptions = {
      useGrouping: true,
      style: 'percent'
    }
    return this.formatNumber(value, options)
  }

  formatCurrency (value: number | bigint, currency: string): string {
    const options: Intl.NumberFormatOptions = {
      useGrouping: true,
      style: 'currency',
      currency
    }
    return Intl.NumberFormat([this.locale.baseName + '', I18nContext.fallbackLocale.baseName + ''], options).format(value)
  }

  // unimplemented map functions

  entries (): IterableIterator<[string, Value]> {
    throw new Error('Method not implemented.')
  }

  keys (): IterableIterator<string> {
    throw new Error('Method not implemented.')
  }

  values (): IterableIterator<Value> {
    throw new Error('Method not implemented.')
  }

  [Symbol.iterator] (): IterableIterator<[string, Value]> {
    throw new Error('Method not implemented.')
  }
}
