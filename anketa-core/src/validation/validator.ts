import { Serializable,ValidatorType } from "../";
import { ValidationContext } from "./";

export type validatorFunction<T> = (val: T) => boolean; 

export function pathSegmentValidator(val: string): boolean {
    return false
}


export abstract class Validator implements Serializable <Validator> {
    _type: ValidatorType;

    constructor (type : ValidatorType) {
        this._type = type;
    }

    public read(o: any): this {
        if (!o.hasOwnProperty("type")) {
            throw new Error("attribute 'type' is missing");
        }
        this._type = o.type;
        return this;
    }

    
    public save(): any {
        return {
            id: this.type
        }
    }

    public validate(val: string, ctx: ValidationContext): boolean {
        throw new Error("not implemented");
    }

    public get type(): ValidatorType {
        return this._type;
    }

}