import { TextValidator, ValidationContext } from '../';

describe('testing TextValidator class', () => {
    test('pattern', () => {
        let validator = new TextValidator();
        expect(() => { validator.pattern = "((...)"  }).toThrow();
        validator.pattern = "^.*$";  
        expect( validator.pattern?.source ).toBe("^.*$");
    });

    test('validate', () => {
        let validator = new TextValidator();
        validator.pattern = "^test$";
        let ctx = new  ValidationContext();
        expect( validator.validate("fail", ctx) ).toBe(false);
        expect( validator.validate("test", ctx) ).toBe(true);

    });
    
});
