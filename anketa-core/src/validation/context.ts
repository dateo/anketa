import { I18nContext } from "../i18n";
import { Diagnostics } from "./diagnostics";

export class ValidationContext {
    readonly diagnostics: Diagnostics;
    readonly i18nContext: I18nContext;

    history: Array<any> = new Array<any>();

    constructor(i18nContext?: I18nContext) {
        this.diagnostics = new Diagnostics();
        if (i18nContext) {
            this.i18nContext = i18nContext;
        } else {
            this.i18nContext = I18nContext.Global;
        }
    }

    setCurrent(current: any): this {
        if ((this.history.length == 0) || (this.history[this.history.length - 1] != current)) {
            this.history.push(current);
        }
        return this;
    }

    get current(): any | undefined {
        if (this.history.length > 0) {
            return this.history[this.history.length - 1]
        }
        return undefined;
    }
}