import { Message } from "./i18n/message";
import { Item, ItemType } from "./item";

export enum QuestionType {
    Open,
    Numeric,
    Rating,
    Scale,
    Question,
    MultipeChoice,
    SingleChoice,
}

export class Question extends Item {
    readonly questionType: QuestionType;
    /** longer description additonally to the title */ 
    description?: Message;
    /** optional help message  */ 
    help?: Message; 
    /**ordinal rank  */ 
    rank: number = 0;

    constructor(id: string, type: QuestionType, title: Message | string) {
        super(id, ItemType.Question, title);
        this.questionType  = type;
    }
}