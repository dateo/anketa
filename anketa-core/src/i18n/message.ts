import Mustache from "mustache";
import { Identifiable } from "../identifiable";
import { Context } from "./context";

export class Message extends Identifiable {
    _message!: string;

    constructor(id: string, message: string) {
        super(id);
        this.message = message;
    }

    public set message(message: string) {
        message = message.trim();
        if (message == "") {
            throw new Error("text must not be emty");
        }
        this._message = message;
    }
    public get message(): string {
        return this._message;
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

        return Mustache.render(this.message, view, undefined, ["{", "}"]);
    }
}