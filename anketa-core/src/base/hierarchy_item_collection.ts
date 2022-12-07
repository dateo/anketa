import { Item, itemFromAny, Serializable, Hierarchical } from "..";

export const PATH_SEPARATOR = ".";

export class HierarchyObjectCollection<T extends Hierarchical> implements Map<string, T>, Serializable<HierarchyObjectCollection<T>>  {
    private readonly items: Map<string, T>;
    constructor() {
        this.items = new Map<string, T>();
    }
    read(o: any): this {
        this.items.clear();
        if (typeof(o) === "string") {
            o = JSON.parse(o);
        }
        if (!Array.isArray(o)) {
            if (Object.keys(o).length == 0) {
                return this;
            }
            throw new Error("invalid data: "+ JSON.stringify(o));
        }
        o.forEach( (src: any )  => {
            let item = itemFromAny(src) ;
            let unk = item as unknown;
            this.set(item.id, unk as T);
        });
        return this;
    }

    save(): any {
        let result = new Array<T>();
        this.items.forEach( (item: T ) => {
            result.push(item.save());
        });
        return result;
    }

    static load(o: any): HierarchyObjectCollection<Item> {
        if (typeof o === "string") {
            o = JSON.parse(o);
        }
        let c = new HierarchyObjectCollection<Item>();
        c.read(o);
        return c;
    }



    clear(): void {
        this.items.clear()
    }
    delete(key: string): boolean {
        return this.items.delete(key);
    }


    getFlatMap(target?: Map<string, T>): Map<string, T> {
        if (!target) {
            target = new Map<string, T>();
        }
        this.items.forEach((value: T, key: string, map: Map<string, T>) => {
            target?.set(value.path, value);
            if (value.children) {
                value.children.getFlatMap(target);
            }
        });
        return target;
    }

    forEach(callbackfn: (value: T, key: string, map: Map<string, T>) => void, thisArg?: any): void {
        this.items.forEach(callbackfn, thisArg);
    }

    get(key: string): T | undefined {
        var path = "";
        let i = key.indexOf(PATH_SEPARATOR)
        if (i > -1) {
            path = key.substring(i+1);
            key = key.substring(0, i);
        }
        let r = this.items.get(key);
        if (r && path != "") {
            let v = r.children.get(path);
            if (v) {
                return v as T;
            }
            return undefined;
        }
        return r;
    }

    add(key: string, item : T) {
        var path = "";
        let i = key.indexOf(PATH_SEPARATOR)
        if (i > -1) {
            path = key.substring(i+1);
            key = key.substring(0, i);
        }
        let r = this.items.get(key);
        if (r && path != "") {
            r.children.add(path, item);
            return;
        }
        this.items.set(key,item);
    }
   
    has(key: string): boolean {
        var path = "";
        let i = key.indexOf(PATH_SEPARATOR)
        if (i > -1) {
            path = key.substring(i+1);
            key = key.substring(0, i);
        }
        let r = this.items.get(key);
        if (r && path != "") {
            return r.children.has(key);
        }
        return this.items.has(key)
    }

    set(key: string, value: T): this {
        if (key.indexOf(PATH_SEPARATOR) > -1) {
            throw new Error("set can not be used with pathes");
        }
        this.items.set(key, value);
        return this;
    }

    get size(): number {
        return this.items.size;
    }
    get deepSize(): number {
        return this.getFlatMap().size;
    }

    entries(): IterableIterator<[string, T]> {
        return this.items.entries();
    }
    keys(): IterableIterator<string> {
        return this.items.keys();
    }
    pathes(): IterableIterator<string> {
        return this.getFlatMap().keys();
    }
    values(): IterableIterator<T> {
        return this.items.values();
    }
    [Symbol.iterator](): IterableIterator<[string, T]> {
        return this.items[Symbol.iterator]();
    }
    [Symbol.toStringTag]: string = "ItemCollextion";
}