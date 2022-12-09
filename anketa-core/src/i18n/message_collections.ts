import { Serializable } from "../base";
import { PATH_SEPARATOR } from "../base/hierarchy_item_collection";
import { I18nContext } from "./context";
import { Message, Translation, Translations } from "./message";


export class MessageCollection implements Serializable<Message> {
  i18nContext: I18nContext = I18nContext.Global;
  items: Map<string, Message>;

  constructor(i18nContext: I18nContext) {
    this.i18nContext = i18nContext;
    this.items = new Map<string, Message>();
    const numeric_errors_nan = "default.validators.numeric.errors.nan";
    this.setTranslations("default.library", [new Translation("en", "anketa"), new Translation("de", "anketa")]);
  }

  get(path: string): Message | undefined {
    return this.items.get(path);
  }

  add(path: string, item: Message) {
    return this.items.set(path, item);
  }

  has(path: string): boolean {
    return this.items.has(path);
  }

  set(path: string, value: Message): this {
    this.items.set(path, value);
    return this;
  }

  setTranslations(path: string, translations: Translations) {
    let message = new Message(path, translations);
    return this.set(path, message);
  }

  get size(): number {
    return this.items.size;
  }
  entries(): IterableIterator<[string, Message]> {
    return this.items.entries();
  }
  keys(): IterableIterator<string> {
    return this.items.keys();
  }
  values(): IterableIterator<Message> {
    return this.items.values();
  }

  readObject(path: string, o: any) {
    if (path !== "") {
      path = path + ".";
    }
    let done = false;
    for (const key in o) {
      let sub = o[key];
      for (const subKey in sub) {
        if (typeof (sub[subKey]) === "string") {
          let msg = new Message(path+key);
          msg.read(sub);
          this.set(path + key, msg);
          done = true;
        }
      }
      if (done) {
        done = false;
        continue;
      }
        this.readObject(path + key, o[key]);
    };
  }


  read(o: any): this {
    this.items.clear();
    if (typeof (o) === "string") {
      o = JSON.parse(o);
    }

    this.readObject("", o)

    return this;
  }

  save(): any {
    let result = {} as any;
    this.items.forEach((item: Message, path: string) => {
      let parent = result;
      let parts = path.split(PATH_SEPARATOR);
      for (let i = 0; i < parts.length - 1; i++) {
        if (!parent.hasOwnProperty(parts[i])) {
          parent[parts[i]] = {};
        }
        parent = parent[parts[i]];
      }
      parent[parts[parts.length - 1]] = item.save();
    });
    return result;
  }



  static Global: MessageCollection = new MessageCollection(I18nContext.Global);
}

export var GlobalMessages: MessageCollection = MessageCollection.Global;
