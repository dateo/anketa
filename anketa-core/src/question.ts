import { TextMessage, Item, ItemType, QuestionType } from "./";

export abstract class Question extends Item {
    questionType: QuestionType;
    /** longer description additonally to the title */
    description?: Text;
    /** optional help message  */
    help?: Text;

    constructor(id: string, type: QuestionType, title: TextMessage) {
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
        if (typeof(o.questionType) === "string") {
            this.questionType = (<any>QuestionType)[o.questionType];
        } else {
            this.questionType = o.questionType as QuestionType;
        }
        return this;
    }

    public save(): any {
        let result = super.save();
        result.questionType = QuestionType[this.questionType];
        return result;
    }
}