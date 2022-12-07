import { I18nContext } from "../i18n";
import { Diagnostics } from "./diagnostics";

export class ValidationContext {
    readonly diagnostics: Diagnostics;
    readonly i18nContext: I18nContext;

    constructor(i18nContext?: I18nContext) {
        this.diagnostics = new Diagnostics();
        if (i18nContext) {
            this.i18nContext = i18nContext;
        } else {
            this.i18nContext = I18nContext.Global;
        }
    }
}