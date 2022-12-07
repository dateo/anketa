import {  Question,QuestionType } from ".";
import type { TextMessage } from "./i18n"

export class NumericQuestion extends Question {

    constructor(id: string, title: TextMessage) {
        super(id, QuestionType.Open, title);
    }
    
    public read(o: any): this {
        super.read(o);
    
        ["questionType"].forEach((required: string) => {
            if (!o.hasOwnProperty(required)) {
                throw new Error("missing '" + required + "' attribute");
            }
        });
        this.questionType = o.questionType as QuestionType;
        return this;
    }

    public save(): any {
        let result =  super.save();
        result = {...result,  ...{
            questionType: this.questionType,
        } };
        return result;
    }

}