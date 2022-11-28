import { Text } from './text';

describe('testing Base class ', () => {
    test('empty text should be rejected', () => {
        expect(() => { let test = new Text("test", "") }).toThrow()
    });
    test('empty trimed text should be rejected', () => {
        expect(() => { let test = new Text("test", "  ") }).toThrow()
    });
    test('accept valid text ', () => {
        expect(() => { let test = new Text("test", "some tett") })
    });
});
