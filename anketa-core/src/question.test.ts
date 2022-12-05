import { OpenQuestion, ItemType, QuestionType } from './';

describe('testing questions class ', () => {
    test('constructor', () => {
        let question = new OpenQuestion("question", "question.long");
        expect(question.type).toBe(ItemType.Question);
        expect(question.questionType).toBe(QuestionType.Open);
    });
});