import {  Question,QuestionType } from "./";

export class OpenQuestion extends Question {
    constructor(id: string, title: string) {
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