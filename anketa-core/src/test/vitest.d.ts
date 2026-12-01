import 'vitest';

interface AnketaMatchers<R = unknown> {
  /** compares the serialized form (`save()`) of two questions */
  toMatchQuestion: (other: unknown) => R;
  /** compares the serialized form (`save()`) of two items */
  toMatchItem: (other: unknown) => R;
}

declare module 'vitest' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type -- module augmentation
  interface Matchers<T = any> extends AnketaMatchers<T> {}
}
