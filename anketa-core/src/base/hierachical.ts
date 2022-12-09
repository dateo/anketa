import { Identifiable, PathSegment } from "./identifiable"
import { HierarchyObjectCollection, PATH_SEPARATOR } from "./hierarchy_item_collection"
import { Serializable } from "./serializable";


export interface Hierarchical extends Identifiable, Serializable<Identifiable> {
    path: string;
    parent: Hierarchical | undefined;
    children: HierarchyObjectCollection<Hierarchical>;
}

export function isHierarchyObject(t :  Hierarchical): t is HierarchyObject<Hierarchical> {
    return (t as HierarchyObject<Hierarchical>).isHierarchyObject === true
}

export class HierarchyObject<T extends Hierarchical> extends PathSegment implements Hierarchical  {
    parent: T | undefined;
    children: HierarchyObjectCollection<T>;
    readonly isHierarchyObject: boolean = true;
   
    constructor(id: string) {
        super(id);
        this.children = new HierarchyObjectCollection()
    }

    public read(o: any): this {
        this.children.clear();
        if (o.hasOwnProperty("id")) {
            this._id = o.id;
        } else {
            throw new Error("id is missing");
        }
        if (o.hasOwnProperty("children")) {
            this.children.read(o.children);
            this.children.forEach((value: Hierarchical, key: string) => {
                value.parent = this;
            })
        }
        return this;
    }

    public save(): any {
        let result = {
            id: this.id,
        } as any;
        if (this.children.size > 0) {
            result.children = this.children.save();
        }
        return result;
    }

    public addChild(item: T): void {
        if (item.parent) {
            throw new Error("item '" + item.id + "' has alerady a parent");
        }
        this.children.set(item.id, item);
        item.parent = this;
    }

    public containsChild(child: T | string): boolean {
        let id: string;
        if (typeof (child) === "string") {
            id = child;
        } else {
            id = child.id;
        }
        return this.children.has(id);
    }
    public removeChild(child: T | string): void {
        let id: string;
        if (typeof (child) === "string") {
            id = child;
        } else {
            if (!child.parent) {
                throw new Error("not a child");
            }
            if (child.parent != this) {
                throw new Error("child of another item");
            }
            id = child.id;
        }

        if (!this.children.has(id)) {
            throw new Error("not a child of this");
        }

        if (typeof (child) === "string") {
            let oldChild = this.children.get(id);
            if (oldChild) {
                oldChild.parent = undefined;
            }
        } else {
            child.parent = undefined;
        }
        this.children.delete(id);
    }

    get path(): string {
        let p: T | undefined = this.parent;
        let path = this.id;
        while (p) {
            path =p.id + PATH_SEPARATOR  + path;
            p = p.parent as  T | undefined;
        }
        return path;
    }
}