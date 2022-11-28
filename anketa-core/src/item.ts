import { Identifiable } from "./identifiable";
import { ItemCollection } from "./item_collection";
import { Text } from "./i18n/text";

export class Item extends Identifiable {
    _type!: string;
    title: Text;
    parent: Item | undefined;
    children: ItemCollection<Item>;

    constructor(id: string, type: string, title: Text | string) {
        super(id);
        this.type = type;
        if (typeof(title) ===  "string") {
            this.title = new Text(id, title);
        } else {
            this.title = title;
        }
        this.children = new ItemCollection()
    }

    get type(): string {
        return this._type;
    }
    private set type(type: string) {
        if (type === "") {
            throw new Error("type must not be empty")
        }
        this._type = type;
    }

    public addChild(item: Item):void{
        if (item.parent) {
            throw new Error("item has alerady a parent"); 
        }
        this.children.set(item.id, item);
        item.parent = this;
    }

    public removeChild(child: Item):void {
        if (child.parent != this) {
            throw new Error("not a child"); 
        }
        if (this.children.has(this.id)){
            throw new Error("not a child"); 
        }
        this.children.delete(child.id);
        child.parent = undefined;
    } 
}