export interface Serializable<T> {
  read: (o: any) => any
  save: () => any
}
export type Constructor<T extends Serializable<T>> = new () => T
