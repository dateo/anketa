import { DEFAULT_LANGUAGE, Value } from "./";

export class I18nContext implements Map<string, Value>  {
    locale: Intl.Locale;
    numberFormat: Intl.NumberFormat;
    numberGroupSeparator: string = ",";
    numberFractionSeparator: string = ".";

    view: any = {};
    size: number = 0;
    static fallbackLocale: Intl.Locale = new Intl.Locale("en-US");
    static Global: I18nContext = new I18nContext(new Intl.Locale("en-US"))

    constructor(locale?: Intl.Locale | string | undefined) {
        if (!locale) {
            locale = I18nContext.fallbackLocale;
        }
        if (typeof locale === "string") {
            locale = new Intl.Locale(locale);
        }
        this.locale = locale;
        this.numberFormat = new Intl.NumberFormat(locale.baseName);
        let parts = this.numberFormat.formatToParts(10000.12);
        parts.forEach( (part: Intl.NumberFormatPart) => {
            if (part.type === "group" ) {
                this.numberGroupSeparator = part.value;
            } else if (part.type === "decimal" ) {
                this.numberFractionSeparator = part.value;
            }
        }) 
    }


    [Symbol.toStringTag]: string = "AnketaI18nContext";

    clear(): void {
        this.view = {};
        this.size = 0;
    }
    delete(key: string): boolean {
        if (this.view.hasOwnProperty(key)) {
            delete this.view[key];
            this.size--;
            return true;
        }
        return false;
    }
    forEach(callbackfn: (value: Value, key: string, map: Map<string, Value>) => void, thisArg?: any): void {
        let map = new Map<string, Value>();
        for (let key in this.view) {
            map.set(key, this.view[key]);
        }
        return map.forEach(callbackfn);
    }

    get(key: string): Value | undefined {
        if (this.view.hasOwnProperty(key)) {
            return this.view[key];
        }
        return undefined;
    }
    has(key: string): boolean {
        return this.view.hasOwnProperty(key); 0
    }
    set(key: string, value: Value): this {
        if (!this.view.hasOwnProperty(key)) {
            this.size++;
        }
        this.view[key] = value;
        return this;
    }

    normalizeNumberString(val: string): string {
        if (this.numberGroupSeparator !== "") {
            val = val.replaceAll(this.numberGroupSeparator, "");
        }
        if (this.numberFractionSeparator !== ".") {
            val = val.replaceAll(this.numberFractionSeparator, ".");
        }
        return val;
    }


    parseInt(val: string): number {
        val = this.normalizeNumberString(val);
        return parseInt(val); 
    }

    parseFloat(val: string): number {
        val = this.normalizeNumberString(val);
        return parseFloat(val); 
    }

    setNumber(key: string, value: number | bigint): this {
        if (!this.view.hasOwnProperty(key)) {
            this.size++;
        }
        this.view[key] = (raw?: boolean) => {
            return raw ? value : this.formatDecimal(value);
        };
        return this;
    }

    setPercent(key: string, value: number | bigint): this {
        if (!this.view.hasOwnProperty(key)) {
            this.size++;
        }
        this.view[key] = (raw?: boolean) => {
            return raw ? value :  this.formatPercent(value);
        };
        return this;
    }

    setCurrency(key: string, value: number | bigint, currency: string): this {
        if (!this.view.hasOwnProperty(key)) {
            this.size++;
        }
        this.view[key] = (raw?: boolean) => {
            return raw ? value :  this.formatCurrency(value, currency) ;
        };
        return this;
    }

    get language(): string {
        return this.locale.language || DEFAULT_LANGUAGE;
    }

    // see: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat
    formatNumber(value: number | bigint, options: Intl.NumberFormatOptions): string {
        if (!options.style) {
            options.useGrouping = true;
            options.style = "decimal";
        }
        return Intl.NumberFormat([this.locale.baseName + "", I18nContext.fallbackLocale.baseName + ""], options).format(value)
    }

    formatDecimal(value: number | bigint): string {
        let options = {
            useGrouping: true,
            style: "decimal"
        } as Intl.NumberFormatOptions;
        if (!Number.isInteger(value)) {
            options.minimumFractionDigits = 2;
        }
        return this.formatNumber(value, options);
    }

    formatPercent(value: number | bigint): string {
        let options = {
            useGrouping: true,
            style: "percent"
        } as Intl.NumberFormatOptions;
        return this.formatNumber(value, options);
    }

    formatCurrency(value: number | bigint, currency: string): string {
        let options = {
            useGrouping: true,
            style: "currency",
            currency: currency,
        } as Intl.NumberFormatOptions;
        return Intl.NumberFormat([this.locale.baseName + "", I18nContext.fallbackLocale.baseName + ""], options).format(value)
    }

    // unimplemented map functions
    
    entries(): IterableIterator<[string, Value]> {
        throw new Error("Method not implemented.");
    }
    keys(): IterableIterator<string> {
        throw new Error("Method not implemented.");
    }
    values(): IterableIterator<Value> {
        throw new Error("Method not implemented.");
    }
    [Symbol.iterator](): IterableIterator<[string, Value]> {
        throw new Error("Method not implemented.");
    }

}