import { Item, ItemType } from "./";

export class Group extends Item {

    constructor(id: string, title: string) {
        super(id, ItemType.Group, title);
    }
}