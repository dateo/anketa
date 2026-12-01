/* eslint-disable @typescript-eslint/no-unused-vars */
import { PathSegment } from '../base/identifiable';

describe('testing Identifyable class ', () => {
  test('empty id should be rejected', () => {
    expect(() => {
      const test = new PathSegment('');
    }).toThrow();
  });
  test('read without id should be rejected', () => {
    expect(() => {
      const test = new PathSegment('test');
      const empty = {};
      test.read(empty);
    }).toThrow();
  });
  test('too long should be rejected', () => {
    expect(() => {
      const test = new PathSegment('0123456789012345678901234567890123456');
    }).toThrow();
  });
  test('invalid pattern (doublue dash) should be rejected', () => {
    expect(() => {
      const test = new PathSegment('a--b');
    }).toThrow();
  });
  test('invalid pattern (starting dash) should be rejected', () => {
    expect(() => {
      const test = new PathSegment('-test');
    }).toThrow();
  });
  test('valid pattern 1', () => {
    const test = new PathSegment('test');
    expect(test.id).toBe('test');
  });
  test('valid pattern 2', () => {
    const test = new PathSegment('test-test');
    expect(test.id).toBe('test-test');
  });
  test('valid pattern 3', () => {
    const test = new PathSegment('test-test-test');
    expect(test.id).toBe('test-test-test');
  });

  test('serialization', () => {
    const test = new PathSegment('test');
    const ser = {
      id: 'serialized',
    };
    test.read(ser);
    expect(test.id).toBe('serialized');
  });
});
