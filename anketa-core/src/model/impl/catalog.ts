import { Item, Group, Identifiable } from "../interfaces"

/**
 * A catalog of questions
 *
 */

export class Catalog implements Group<Item> {
    getChildren(): Item[] {
        throw new Error("Method not implemented.");
    }
}