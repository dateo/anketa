import 'vitest';

interface AnketaMatchers<R = unknown> {
  /** compares the serialized form (`save()`) of two questions */
  toMatchQuestion: (other: unknown) => R;
  /** compares the serialized form (`save()`) of two items */
  toMatchItem: (other: unknown) => R;
}

declare module 'vitest' {
  interface Matchers<T = any> extends AnketaMatchers<T> {}
}
