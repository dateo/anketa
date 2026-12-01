export interface Serializable {
  /**
   * Serialize the object as POJO object that can be transfered over a wire ore be stored
   *
   * @memberof Serializable
   */
  read: (o: any) => any;
  /**
   * Create a type Object from a previously as POJO serialized object-
   *
   * @memberof Serializable
   */
  save: () => any;
}
export type Constructor<T extends Serializable> = new () => T;
