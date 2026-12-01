export interface Resolvable {
  read: (o: any) => any;
  save: () => any;
}
export type Constructor<T extends Resolvable> = new () => T;
