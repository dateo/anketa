export interface Serializable {
  read: (o: any) => any
  save: () => any
}
export type Constructor<T extends Serializable> = new () => T
