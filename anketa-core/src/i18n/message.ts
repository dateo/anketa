import { render as MustacheRender } from "mustache";
import { Serializable, I18nContext, PathSegment, Identifiable, Hierarchical } from "../";
import { PATH_SEPARATOR } from "../base/hierarchy_item_collection";

export const DEFAULT_LANGUAGE = "EN";

export class Translation implements Serializable<Translation> {
    language: string;
    message: string;

    constructor (language: string, message: string) {
        this.language = language;
        this.message = message;
    }
    read(o: any) {
        for (let lang in o) {
            this.language = lang;
            this.message = o[lang];
            return;
        }
    }
    save() {
        let result =  {} as any;
        result [this.language] = this.message;
        return result;
    }
};


export type Translations = Array<Translation>;


export class Message implements Identifiable , Serializable<Message>   {
    private readonly translations: Map<string, string>;
    id: string;
    public constructor(id: string, message: string, language?: string);
    public constructor(id: string);
    public constructor(id: string, translations: Translations);

    public constructor(...args: any[]) {
        let parts = args[0].split(PATH_SEPARATOR);
        this.id=args[0];

        this.translations = new Map<string, string>();
        if (args.length == 1) {
            return;
        }
        let language = undefined;
        let message = "N/A";
        if (args.length >= 1) {
            message = args[1];
        }

        if (args.length == 2 && Array.isArray(args[1])) {
            let translations = args[1] as Translations;
            translations.forEach((v: Translation) => {
                this.setTranslation(v.language, v.message);
            });
            return;
        }

        if (args.length >= 2) {
            language = args[2];
        }
        if (!language) {
            language = DEFAULT_LANGUAGE;
        }
        this.setTranslation(language.toUpperCase(), message);
    }

    static load(o: any): Message {
        if (typeof o === "string") {
            o = JSON.parse(o);
        }
        let m = new Message("t_m_p");
        m.read(o);
        return m;
    }

    public read(o: any): this {
        for (let lng in o) {
            this.setTranslation(lng, o[lng]);
        }
        return this;
    }

    save(): any {
        return Object.fromEntries(this.translations);
    }

    public setTranslation(language: string, message: string) {
        message = message.trim();
        if (message == "") {
            throw new Error("message must not be empty");
        }
        this.translations.set(language.toUpperCase(), message);
    }

    public getTranslation(language: string | undefined): string {
        let val: string | undefined;
        if (language) {
            language = language.toUpperCase();
            //return requested language
            val = this.translations.get(language);
            if (val) {
                return val;
            }
        }
        // rerturn default if given
        if (language != DEFAULT_LANGUAGE && (this.translations.has(DEFAULT_LANGUAGE))) {
            val = this.translations.get(DEFAULT_LANGUAGE);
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
        return this.render(I18nContext.Global);
    }

    public render(context?: I18nContext | any): string {
        let view = {};
        if (context && context instanceof I18nContext) {
            view = context.view
        } else {
            if (context) {
                view = context;
            }
            context = I18nContext.Global;
        }

        return MustacheRender(this.getTranslation(context.langauge), view, undefined, ["{", "}"]);
    }

}
