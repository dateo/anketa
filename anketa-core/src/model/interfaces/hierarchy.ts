import { Item, Group } from "./"

export interface Hierarchy<T extends Item> extends Group<T> {
    getItems() : Array<T> 
}
