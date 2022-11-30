import { ItemType } from './item';
import { OpenQuestion } from './open_question';
import { QuestionType } from './question';

describe('testing OpenQuestion class ', () => {
    test('constructor', () => {
        let question = new OpenQuestion("question","What ist the answer");
        expect(question.questionType).toBe(QuestionType.Open);
    });
});