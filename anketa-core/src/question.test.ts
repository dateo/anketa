import { ItemType } from './item';
import { Question, QuestionType } from './question';

describe('testing questions class ', () => {
    test('constructor', () => {
        let question = new Question("question", QuestionType.Open, "What ist the answer");
        expect(question.type).toBe(ItemType.Question);
        expect(question.questionType).toBe(QuestionType.Open);
    });
});