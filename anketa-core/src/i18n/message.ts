import Mustache from "mustache";
import { Identifiable } from "../identifiable";
import { Context } from "./context";

export const DEFAULT_LANGUAGE = "EN";

export class Message extends Identifiable {
    private readonly translations: Map<string, string>;

    constructor(id: string, message: string, language?: string) {
        super(id);
        this.translations = new Map<string,string>();
        if (!language) {
            language = DEFAULT_LANGUAGE;
        }
        this.setTranslation(language.toUpperCase(),  message);
    }

    public setTranslation(language: string, message: string) {
        message = message.trim();
        if (message == "") {
            throw new Error("message must not be empty");
        }
        this.translations.set(language.toUpperCase(),message);
    }

    public getTranslation(language: string | undefined): string {
        let val: string | undefined;
        if (language) {
            language = language.toUpperCase();
            //return requested language
            val =  this.translations.get(language);
            if (val) {
                return val;
            }
        }
        // rerturn default if given
        if (language != DEFAULT_LANGUAGE && (this.translations.has(DEFAULT_LANGUAGE)) ){
            val =  this.translations.get(DEFAULT_LANGUAGE);
            if (val) {
                return val;
            }
        }
        // return first available
        if (this.translations.size == 1) {
            for (val in this.translations) {
                return val;
            }
        }
        throw new Error("could not get translation");
    }

    public toString(): string {
        return this.render(Context.Global);
    }

    public render(context?: Context | any): string {
        let view = {};
        if (context && context instanceof Context) {
            view = context.view
        } else {
            if (context) {
                view = context;
            }
            context = Context.Global;
        }

        return Mustache.render(this.getTranslation(context.langauge), view, undefined, ["{", "}"]);
    }
}