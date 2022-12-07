import { ValidatorType } from "../";
import { ValidationContext, ValidationError, Validator, Diagnostics, Diagnostic, Severity } from "./";


export class TextValidator extends Validator {
    min_length: number = 1;
    max_length: number = 512;
    private _pattern: RegExp | undefined;

    constructor () {
        super(ValidatorType.Text);
    }

    public validate(val: string, ctx: ValidationContext): boolean {
        if (val.length < this.min_length) {
            ctx.diagnostics.push(new ValidationError(""  ))
        }
        return false;
    }

    public read(o: any): this {
        if (o.hasOwnProperty("min_length")) {
            this.min_length = o.min_length;
        }
        if (o.hasOwnProperty("max_length")) {
            this.max_length = o.max_length;
        }
        if (o.hasOwnProperty("pattern")) {
            this.pattern = o.pattern;
        }
        return this;
    }

    public save(): any {
        let result = {
            id: this.type
        } as any;
        if (this.min_length != Number.MIN_SAFE_INTEGER) {
            result.min = this.min_length;
        }
        if (this.max_length != Number.MAX_SAFE_INTEGER) {
            result.max = this.max_length;
        }
        if (this._pattern) {
            result.pattern = this._pattern.source;
        }
        return result;
    }

    public get pattern():RegExp | undefined {
        return this._pattern;
    }
    public set pattern(val: string |RegExp | undefined){
        if (!val) {
            this._pattern = undefined;
            return;
        }
        if ( typeof(val) === "string") {
            val = new RegExp(val);
        }  
        this._pattern = val;
    }
}