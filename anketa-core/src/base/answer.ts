import { I18nContext } from "../i18n";

export type AnswerValue = boolean | string | string[] | number | undefined

export class Answer {
    raw: AnswerValue
    timestamp: number

    constructor(val?: AnswerValue) {
        this.raw = val;
        this.timestamp = Date.now()
    }

    public toString(): string {
        if (!this.raw) {
            return ""
        }
        if (Array.isArray(this.raw)) {
            return this.raw.join(", ")
        }
        return this.raw.toString()
    }

    render(ctx: I18nContext): string {
        return ctx.render(this.raw)
    }

}