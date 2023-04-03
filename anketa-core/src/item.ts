import { ItemType } from './types'
import { PATH_SEPARATOR } from './base/hierarchy_item_collection'
import { HierarchyObject } from './base/hierachical'
import { type Serializable } from './base/serializable'
import { validText, type TextMessage, readTextMessage, saveTextMessage } from './i18n/text_message'
import { GlobalMessages } from './i18n/message_collections'

export abstract class Item extends HierarchyObject<Item> implements Serializable {
  _type: ItemType
  private _title: TextMessage
  readonly attributes: Map<string, any>

  constructor (id: string, type: ItemType, title: TextMessage) {
    super(id)
    if (!validText(title)) {
      // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
      throw new Error(`invalid title path '${title}'`)
    }
    this._type = type
    this._title = title
    this.attributes = new Map<string, any>()
  }

  public item<T extends Item> (key: string): T | undefined {
    let parts = key.split(PATH_SEPARATOR)
    if ((parts.length > 0) && this.children.has(parts[0])) {
      const child = this.children.get(parts[0]) as T
      if (parts.length === 1) {
        return child
      }
      parts = parts.slice(1)
      return child.item(parts.join(PATH_SEPARATOR))
    }
    return undefined
  }

  public get title (): TextMessage {
    let t: TextMessage = this._title
    if (typeof (t) === 'string') {
      const msg = GlobalMessages.get(t)
      if (msg != null) {
        t = msg
      }
    }
    return t
  }

  public set title (title: TextMessage) {
    this._title = title
  }

  public read (o: any): this {
    super.read(o)
    this.attributes.clear()
    if (Object.prototype.hasOwnProperty.call(o, 'attributes')) {
      Object.entries<Map<string, any>>(o.attributes).forEach((entry: [string, any]) => {
        this.attributes.set(entry[0], entry[1])
      })
    }

    ['type', 'title'].forEach((required: string) => {
      if (!Object.prototype.hasOwnProperty.call(o, required)) {
        throw new Error("missing '" + required + "' attribute")
      }
    })
    if (typeof (o.type) === 'string') {
      this._type = (ItemType[o.type] as any) as ItemType
    } else {
      this._type = o.type as ItemType
    }

    this._title = readTextMessage(o.title, this.path)
    return this
  }

  public save (): any {
    let result = super.save()
    result = {
      ...result,
      ...{
        type: ItemType[this.type],
        title: saveTextMessage(this._title)
      }
    }
    if (this.attributes.size > 0) {
      result.attributes = Object.fromEntries(this.attributes)
    }

    return result
  }

  get type (): ItemType {
    return this._type
  }
}
