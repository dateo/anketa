import { Item } from "./item";

export class ItemCollection<T extends Item> extends Map<string,T> {
    
}