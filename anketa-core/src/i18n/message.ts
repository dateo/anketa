import Mustache from 'mustache'
import { type Identifiable, type Serializable } from '../base'
import { I18nContext } from './context'

export const DEFAULT_LANGUAGE = 'en'

export class Translation implements Serializable {
  language: string
  message: string

  constructor (language: string, message: string) {
    this.language = language.toLowerCase()
    this.message = message
  }

  read (o: any): void {
    /* eslint-disable no-unreachable-loop */
    for (const lang in o) {
      this.language = lang.toLowerCase()
      this.message = o[lang]
      return
    }
    /* eslint-enable no-unreachable-loop */
  }

  save (): any {
    const result = {} as any
    result[this.language] = this.message
    return result
  }

  public toString (): string {
    return this.message
  }
};

export type Translations = Translation[]

export class Message implements Identifiable, Serializable {
  private readonly translations: Map<string, string>
  id: string
  public constructor (id: string, message: string, language?: string)
  public constructor (id: string)
  public constructor (id: string, translations: Translations)

  public constructor (...args: any[]) {
    this.id = args[0]

    this.translations = new Map<string, string>()
    if (args.length === 1) {
      return
    }
    let language
    let message = 'N/A'
    if (args.length >= 1) {
      message = args[1]
    }

    if (args.length === 2 && Array.isArray(args[1])) {
      const translations = args[1] as Translations
      translations.forEach((v: Translation) => {
        this.setTranslation(v.language, v.message)
      })
      return
    }

    if (args.length >= 2) {
      language = args[2]
    }
    if (language === undefined) {
      language = DEFAULT_LANGUAGE
    }
    this.setTranslation(language.toLowerCase(), message)
  }

  static load (o: any): Message {
    if (typeof o === 'string') {
      o = JSON.parse(o)
    }
    const m = new Message('t_m_p')
    m.read(o)
    return m
  }

  public read (o: any): this {
    for (const lng in o) {
      this.setTranslation(lng, o[lng])
    }
    return this
  }

  save (): any {
    return Object.fromEntries(this.translations)
  }

  public setTranslation (language: string, message: string): void {
    message = message.trim()
    if (message === '') {
      throw new Error('message must not be empty')
    }
    this.translations.set(language.toLowerCase(), message)
  }

  public getTranslation (language?: string, strict?: boolean): string {
    let val: string | undefined
    if (typeof (language) === 'string') {
      language = language.toLowerCase()
      // return requested language
      val = this.translations.get(language)
      if (val !== undefined) {
        return val
      }
    }

    if (strict === true) {
      throw new Error('could not get translation')
    }

    // rerturn default if given
    if (language !== DEFAULT_LANGUAGE && (this.translations.has(DEFAULT_LANGUAGE))) {
      val = this.translations.get(DEFAULT_LANGUAGE)
      if (val !== undefined) {
        return val
      }
    }
    // return first available
    if (this.translations.size === 1) {
      /* eslint-disable no-unreachable-loop */
      for (val in this.translations) {
        return val
      }
      /* eslint-enable no-unreachable-loop */
    }
    throw new Error('could not get translation')
  }

  public toString (): string {
    return this.render(I18nContext.Global)
  }

  public render (context?: I18nContext | any): string {
    let view = {}
    if (context instanceof I18nContext) {
      view = context.view
    } else {
      if (context !== undefined) {
        view = context
      }
    }
    if (context === undefined) {
      context = I18nContext.Global
    }

    return Mustache.render(this.getTranslation(context.language), view, undefined, ['{', '}'])
  }
}
