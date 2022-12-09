import { GlobalMessages, Translation, ValidatorType } from "../";
import { ValidationContext, ValidationError, Validator } from "./";

export class NumericValidator extends Validator {
    min: number = Number.MIN_SAFE_INTEGER;
    max: number = Number.MAX_SAFE_INTEGER;
    // 0 means integer
    private _decimals: number = 0;

    constructor() {
        super(ValidatorType.Numeric);
    }

    static numeric_errors_to_low = "default.validators.numeric.errors.to_short";
    static numeric_errors_to_high = "default.validators.numeric.errors.to_long";
    static numeric_errors_nan = "default.validators.numeric.errors.nan";
    static {
        GlobalMessages.setTranslations(NumericValidator.numeric_errors_to_low, [new Translation("en", "Value is to low"), new Translation("de", "Eingabewert ist gering")]);
        GlobalMessages.setTranslations(NumericValidator.numeric_errors_to_high, [new Translation("en", "Value is to high"), new Translation("de", "Eingabewert zu hoch")]);
        GlobalMessages.setTranslations(NumericValidator.numeric_errors_nan, [new Translation("en", "Value is not a number"), new Translation("de", "Eingabe ist keien Zahl")]);
    }

    public validate(val: string, ctx: ValidationContext): boolean {
        let result = true;
        let nVal: number;
        if (this.decimals > 0) {
            nVal = ctx.i18nContext.parseFloat(val);
        } else {
            nVal = ctx.i18nContext.parseInt(val);
        }
        if (Number.isNaN(nVal)) {
            ctx.diagnostics.push(new ValidationError(NumericValidator.numeric_errors_nan, undefined, ctx.current || this, undefined));
            result = false;
        } else {
            if (nVal < this.min) {
                ctx.diagnostics.push(new ValidationError(NumericValidator.numeric_errors_to_low, undefined, ctx.current || this));
                result = false;
            }
            if (nVal > this.max) {
                ctx.diagnostics.push(new ValidationError(NumericValidator.numeric_errors_to_high, undefined, ctx.current || this));
                result = false;
            }
        }
        return result;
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

    public get decimals(): number {
        return this._decimals;
    }
    public set decimals(val: number) {
        if (val < 0) {
            throw new Error("decimals must be 0 or a positive number");
        }
        this._decimals = val;
    }
}