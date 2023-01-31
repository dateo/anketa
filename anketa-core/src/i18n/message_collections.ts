import { type Serializable } from '../base'
import { PATH_SEPARATOR } from '../base/hierarchy_item_collection'
import { I18nContext } from './context'
import { Message, Translation, type Translations } from './message'
import { type OptionMap, type Options, type TextMessage } from './text_message'

export class MessageCollection implements Serializable {
  i18nContext: I18nContext = I18nContext.Global
  items: Map<string, Message>
  static lib_name = 'default.library'

  constructor (i18nContext: I18nContext) {
    this.i18nContext = i18nContext
    this.items = new Map<string, Message>()
    this.setTranslations(MessageCollection.lib_name, [new Translation('en', 'anketa'), new Translation('de', 'anketa')])
  }

  getOptions (options: Options): OptionMap {
    const result = new Map<string, TextMessage>()
    if (typeof (options) === 'string') {
      const messages = this.messagesWithPrefix(options)
      messages.forEach((m, k) => {
        if (m !== undefined) {
          const id = this.render(m)
          result.set(id, m)
        }
      })
    }
    return result
  }

  render (text: TextMessage): string {
    return this.i18nContext.render(text)
  }

  get (path: string): Message | undefined {
    const result = this.items.get(path)
    if ((result === undefined) && (this !== GlobalMessages)) {
      return GlobalMessages.get(path)
    }
    return result
  }

  add (path: string, item: Message): Map<string, Message> {
    return this.items.set(path, item)
  }

  has (path: string): boolean {
    return this.items.has(path)
  }

  set (path: string, value: Message): this {
    this.items.set(path, value)
    return this
  }

  setTranslations (path: string, translations: Translations): this {
    const message = new Message(path, translations)
    return this.set(path, message)
  }

  get size (): number {
    return this.items.size
  }

  entries (): IterableIterator<[string, Message]> {
    return this.items.entries()
  }

  messagesWithPrefix (prefix: string): Map<string, Message> {
    if ((prefix !== '') && (!prefix.endsWith(PATH_SEPARATOR))) {
      prefix = prefix + PATH_SEPARATOR
    }
    const result = new Map<string, Message>()
    this.items.forEach((item, k) => {
      if (k.startsWith(prefix)) {
        if (item !== undefined) {
          result.set(k, item)
        }
      }
    })
    return result
  }

  keys (): IterableIterator<string> {
    return this.items.keys()
  }

  values (): IterableIterator<Message> {
    return this.items.values()
  }

  readObject (path: string, o: any): void {
    if (path !== '') {
      path = path + '.'
    }
    let done = false
    for (const key in o) {
      const sub = o[key]
      for (const subKey in sub) {
        if (typeof (sub[subKey]) === 'string') {
          const msg = new Message(path + key)
          msg.read(sub)
          this.set(path + key, msg)
          done = true
        }
      }
      if (done) {
        done = false
        continue
      }
      this.readObject(path + key, o[key])
    };
  }

  read (o: any): this {
    this.items.clear()
    if (typeof (o) === 'string') {
      o = JSON.parse(o)
    }

    this.readObject('', o)

    return this
  }

  save (): any {
    const result = {} as any
    this.items.forEach((item: Message, path: string) => {
      let parent = result
      const parts = path.split(PATH_SEPARATOR)
      for (let i = 0; i < parts.length - 1; i++) {
        if (!Object.prototype.hasOwnProperty.call(parent, parts[i])) {
          parent[parts[i]] = {}
        }
        parent = parent[parts[i]]
      }
      parent[parts[parts.length - 1]] = item.save()
    })
    return result
  }

  static Global: MessageCollection = new MessageCollection(I18nContext.Global)
}

export const GlobalMessages: MessageCollection = MessageCollection.Global
