import { Item, ItemType } from "./";

export class Catalog extends Item {

    constructor(id: string, title: string) {
        super(id, ItemType.Catalog, title);
    }
}