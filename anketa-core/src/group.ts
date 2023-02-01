import { readTextMessage, saveTextMessage, Item, ItemType, type TextMessage } from './'

export class Group extends Item {
  /** longer description additonally to the title */
  description?: TextMessage

  constructor (id: string, title: TextMessage) {
    super(id, ItemType.Group, title)
  }

  public read (o: any): this {
    super.read(o)
    if (Object.prototype.hasOwnProperty.call(o, 'description') && (o.description !== undefined)) {
      this.description = readTextMessage(o.description, this.path)
    }
    return this
  }

  public save (): any {
    const result = super.save()
    if (this.description !== undefined) {
      result.description = saveTextMessage(this.description)
    }
    return result
  }
}
