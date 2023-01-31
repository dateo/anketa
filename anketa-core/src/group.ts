import { Item, ItemType, type TextMessage } from './'

export class Group extends Item {
  constructor (id: string, title: TextMessage) {
    super(id, ItemType.Group, title)
  }
}
