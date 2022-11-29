import { Identifiable } from "./identifiable";
import { ItemCollection } from "./item_collection";
import { Message } from "./i18n/message";

export enum ItemType {
    Catalog,
    Group,
    Question,
    Choice,
}


export class Item extends Identifiable {
    readonly type: ItemType;
    title: Message;
    parent: Item | undefined;
    children: ItemCollection<Item>;

    constructor(id: string, type: ItemType, title: Message | string) {
        super(id);
        this.type = type;
        if (typeof (title) === "string") {
            this.title = new Message(id, title);
        } else {
            this.title = title;
        }
        this.children = new ItemCollection()
    }

    public addChild(item: Item): void {
        if (item.parent) {
            throw new Error("item has alerady a parent");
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
}