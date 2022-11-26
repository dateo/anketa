import { Identifiable } from "../interfaces";

  
export class Base implements Identifiable {
    #id!: string;

    constructor(id: string) {
        this.id = id;
    }
    get id(): string {
        return this.#id;
    }
    set id(id: string) {
        if (id === "") {
            throw new Error("id must not be empty")
        }
        this.#id = id
    }
}