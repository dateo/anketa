import { TextValidator, ValidationContext } from '..';

describe('testing TextValidator class', () => {
    test('pattern', () => {
        let validator = new TextValidator();
        expect(() => { validator.pattern = "((...)" }).toThrow();
        validator.pattern = "^.*$";
        expect(validator.pattern?.source).toBe("^.*$");
    });

    test('validate', () => {
        let ctx = new ValidationContext();
        let validator = new TextValidator();
        expect(validator.validate("any text ist valid 123?!aüöä", ctx)).toBe(true);
        validator.pattern = "^test$";
        expect(validator.validate("fail", ctx)).toBe(false);
        expect(validator.validate("test", ctx)).toBe(true);
        validator.max_length = 2;
        expect(validator.validate("test", ctx)).toBe(false);
        validator.pattern = ".*";
        validator.max_length = 10;
        validator.min_length = 2;
        expect(validator.validate("1", ctx)).toBe(false);
        expect(validator.validate("1234567890123", ctx)).toBe(false);

        validator.pattern = undefined;
        validator.min_length = 1;
        validator.max_length = 100;
        expect(validator.validate("line1\nline2", ctx)).toBe(false);
        validator.multi_line = true;
        expect(validator.validate("line1\nline2", ctx)).toBe(true);
    });

    test('serialization', () => {
        let validator = new TextValidator();
        validator.pattern = "^test$";
        validator.multi_line = true;
        validator.min_length = 10;
        validator.max_length = 30;
        let obj = validator.save();
        let read = new TextValidator();
        read.read(obj);
        expect(read).toEqual(validator);
    });
});
