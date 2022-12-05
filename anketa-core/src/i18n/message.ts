import { render as MustacheRender }  from "mustache";
import { Identifiable } from "../identifiable";
import { Serializable } from "../serializable";
import { Context } from "./context";

export const DEFAULT_LANGUAGE = "EN";

export class Message extends Identifiable implements Serializable<Message>   {
    private readonly translations: Map<string, string>;

    public constructor(id: string, message: string, language?: string);
    public constructor(id: string);

    public constructor(...args: any[]) {
        super(args[0]);
        this.translations = new Map<string, string>();
        if (args.length == 1) {
            return;
        }
        let language = undefined;
        let message = "N/A";
        if (args.length >= 1) {
            message = args[1];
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
        super.read(o);
        if (o.hasOwnProperty("translations")) {
            for (let lng in o.translations) {
                this.setTranslation(lng, o.translations[lng]);
            }
        }
        return this;
    }

    save(): any {
        return {
            id: this.id,
            translations: Object.fromEntries(this.translations),
        };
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

        return MustacheRender(this.getTranslation(context.langauge), view, undefined, ["{", "}"]);
    }
}