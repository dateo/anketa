import { OpenQuestion, QuestionType } from './';

describe('testing OpenQuestion class ', () => {
    test('constructor', () => {
        let question = new OpenQuestion("question","question.one.title");
        expect(question.questionType).toBe(QuestionType.Open);
    });
});