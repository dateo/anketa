import { Identifiable } from "./identifiable"
import { Group } from "./group"

export interface Child extends Identifiable {
    getParent() : Group<Child>
}
