import { Hierarchical, HierarchyObjectCollection, Serializable } from "../base";
import { I18nContext } from "./context";
import { Message, Translations } from "./message";


export class MessageCollection implements Serializable<Message> {
  i18nContext: I18nContext = I18nContext.Global;
  items: HierarchyObjectCollection<Message>;

  constructor(i18nContext: I18nContext) {
    this.i18nContext = i18nContext;
    this.items = new HierarchyObjectCollection();
  }



  get(path: string): Message | undefined {
    return this.items.get(path);
  }
  add(path: string, item: Message) {
    return this.items.add(path, item);
  }

  has(path: string): boolean {
    return this.items.has(path);
  }


  setMessage(path: string, value: Message): this {
    this.items.set(path, value);
    return this;
  }

  setTranslations(path: string, translations: Translations) {
    let parts = path.split(".");
    let id=parts[parts.length-1];
    let message = new Message(id, translations);
    return this.items.add(path, message);
  }


  get size(): number {
    return this.items.getFlatMap().size;
  }

  entries(): IterableIterator<[string, Message]> {
    return this.items.entries();
  }
  keys(): IterableIterator<string> {
    return this.items.keys();
  }
  pathes(): IterableIterator<string> {
    return this.items.getFlatMap().keys();
  }
  values(): IterableIterator<Message> {
    return this.items.values();
  }

  read(o: any) {
    throw new Error("Method not implemented.");
  }

  save() {
    throw new Error("Method not implemented.");
  }

  static Global: MessageCollection = new MessageCollection(I18nContext.Global);
}

export var GlobalMessages: MessageCollection = MessageCollection.Global;
