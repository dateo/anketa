import { Child } from "./child"

export interface Group<T extends Child> {
    getChildren() : Array<T> 
}
