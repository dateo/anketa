import { Identifiable } from "../identifiable";

export class Text extends Identifiable {
    _text!: string;

    constructor(id: string, text: string) {
        super(id);
        this.text = text;
    }

    public set text(text: string) {
        text = text.trim();
        if (text == "") {
            throw new Error("text must not be emty");
        }
        this._text = text;
    }
    public get text(): string {
        return this._text;
    }

    toString(): string {
        return this.text;
    }


}