import { ValidatorType } from "../types";
import { Validator } from "./validator";


export class NumericValidator extends Validator {
    min: number = Number.MIN_SAFE_INTEGER;
    max: number = Number.MAX_SAFE_INTEGER;
    // 0 means integer
    private _decimals: number = 0;

    constructor () {
        super(ValidatorType.Numeric);
    }

    public read(o: any): this {
        if (o.hasOwnProperty("min")) {
            this.min = o.min;
        }
        if (o.hasOwnProperty("max")) {
            this.max = o.max;
        }
        if (o.hasOwnProperty("decimals")) {
            this.decimals = o.decimals;
        }
        return this;
    }

    public save(): any {
        let result = {
            id: this.type
        } as any;
        if (this.min != Number.MIN_SAFE_INTEGER) {
            result.min = this.min;
        }
        if (this.max != Number.MAX_SAFE_INTEGER) {
            result.max = this.max;
        }
        if (this.decimals > 0) {
            result.decimals = this.decimals;
        }
        return result;
    }

    public get decimals():number {
        return this.decimals;
    }
    public set decimals(val: number) {
        if (val < 0) {
            throw new Error("decimals must be 0 or a positive number");
        } 
        this._decimals = val;
    }
}