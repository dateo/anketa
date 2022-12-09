import { PathSegment } from '../';

describe('testing Identifyable class ', () => {
  test('empty id should be rejected', () => {
    expect( () => {let test =  new PathSegment("")}).toThrow()
  });
  test('too long should be rejected', () => {
    expect( () => {let test =  new PathSegment("01234567900123456790012345679012345")}).toThrow()
  });
  test('invalid pattern (doublue dash) should be rejected', () => {
    expect( () => {let test =  new PathSegment("a--b")}).toThrow()
  });
  test('invalid pattern (starting dash) should be rejected', () => {
    expect( () => {let test =  new PathSegment("-test")}).toThrow()
  });
  test('valid pattern 1', () => {
    let test =  new PathSegment("test");
    expect(test.id).toBe("test");
  });
  test('valid pattern 2', () => {
    let test =  new PathSegment("test-test");
    expect(test.id).toBe("test-test");
  });
  test('valid pattern 3', () => {
    let test =  new PathSegment("test-test-test");
    expect(test.id).toBe("test-test-test");
  });
});
