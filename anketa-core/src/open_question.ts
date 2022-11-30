import { Message } from "./i18n/message";
import { Question, QuestionType } from "./question";

export class OpenQuestion extends Question {
    constructor(id: string, title: Message | string) {
        super(id, QuestionType.Open, title);
    }
}