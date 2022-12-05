import { Message } from "./i18n/message";
import { Item } from "./item";
import { ItemType, QuestionType } from "./types";

export abstract class Question extends Item {
    questionType: QuestionType;
    /** longer description additonally to the title */
    description?: Message;
    /** optional help message  */
    help?: Message;

    constructor(id: string, type: QuestionType, title: string) {
        super(id, ItemType.Question, title);
        this.questionType = type;
    }

    public read(o: any): this {
        super.read(o);
        ["questionType"].forEach((required: string) => {
            if (!o.hasOwnProperty(required)) {
                throw new Error("missing '" + required + "' attribute");
            }
        });
        this.questionType = (<any>QuestionType)[o.questionType];
        return this;
    }

    public save(): any {
        let result = super.save();
        result.questionType = QuestionType[this.questionType];
        return result;
    }

}