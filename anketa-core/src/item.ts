import { Message } from "./i18n/message";
import { Identifiable, validPath, ItemCollection, ItemType } from "./";
import { Serializable } from "./serializable";

export abstract class Item extends Identifiable implements Serializable<Message>  {
    _type: ItemType;
    title: string;
    parent: Item | undefined;
    children: ItemCollection<Item>;

    constructor(id: string, type: ItemType, title: string) {
        super(id);
        if (!validPath.test(title)) {
            throw new Error("invalid title path '" + title + "'");
        }
        this._type = type;
        this.title = title;
        this.children = new ItemCollection()
    }

    public read(o: any): this {
        super.read(o);
        ["title", "type"].forEach((required: string) => {
            if (!o.hasOwnProperty(required)) {
                throw new Error("missing '" + required + "' attribute");
            }
        });

        this._type = (<any>ItemType)[o.type];
        this.title = o.title;
        if (o.hasOwnProperty("children")) {
            this.children.read(o.children);
        } else {
            this.children.clear();
        }
        return this;
    }

    public save(): any {
        let result = {
            id: this.id,
            type: ItemType[this._type],
            title: this.title,
        } as any;
        if (this.children.size > 0) {
            console.log(this.children.save());
            result.children = this.children.save();
        }
        return result;
    }


    public addChild(item: Item): void {
        if (item.parent) {
            throw new Error("item '" + item.id + "' has alerady a parent");
        }
        this.children.set(item.id, item);
        item.parent = this;
    }

    public containsChild(child: Item | string): boolean {
        let id: string;
        if (child instanceof Item) {
            id = child.id;
        } else {
            id = child;
        }
        return this.children.has(id);
    }
    public removeChild(child: Item | string): void {
        let id: string;
        if (child instanceof Item) {
            if (!child.parent) {
                throw new Error("not a child");
            }
            if (child.parent != this) {
                throw new Error("child of another item");
            }
            id = child.id;
        } else {
            id = child;
        }

        if (!this.children.has(id)) {
            throw new Error("not a child of this");
        }

        if (child instanceof Item) {
            child.parent = undefined;
        } else {
            let oldChild = this.children.get(id);
            if (oldChild) {
                oldChild.parent = undefined;
            }
        }
        this.children.delete(id);
    }

    get path(): string {
        if (this.parent) {
            this.parent.path + "." + this.id;
        }
        return this.id;
    }

    get type(): ItemType {
        return this._type;
    }
}