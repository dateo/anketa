import { Base } from './base'

describe('testing Base class ', () => {
  test('empty id should be rejected', () => {
    expect(new Base("")).toThrow()
  });
});
