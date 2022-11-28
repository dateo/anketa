const validId = new RegExp('^[a-zA-Z0-9]+([a-zA-Z0-9\-_]{0,1}[a-zA-Z0-9]+)*$');

// Base class for everything that has an ID
// an id must start and end with an charactor or number any may contain. It may be segmented using dashes and underscores.
// an id may be 32 characters at most.
export class Identifiable {
    _id!: string;


    constructor(id: string) {
        this.id = id;
    }
    get id(): string {
        return this._id;
    }
    set id(id: string) {
        if (id === "") {
            throw new Error("id must not be empty")
        }
        if (!validId.test(id)) {
            throw new Error("not a valid id.")
        }
        if (id.length > 32) {
            throw new Error("id is too long.")
        }
        this._id = id;
    }
}