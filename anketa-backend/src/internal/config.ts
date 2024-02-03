import { type Storage, InMemoryStore } from 'anketa-core'

export class Configuration {
  private static _instance: Configuration
  private readonly _store: Storage

  constructor () {
    this._store = new InMemoryStore()
  }

  public static get instance (): Configuration {
    if (!Configuration._instance) {
      Configuration._instance = new Configuration()
    }
    return Configuration._instance
  }

  public get store (): Storage {
    return this._store
  }
}
