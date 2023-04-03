import { type Item, itemFromAny, type Serializable, type Hierarchical, HierarchyObject } from '..'

export const PATH_SEPARATOR = '.'

export function isHierarchyObjectCollection (t: any): t is HierarchyObjectCollection<Hierarchical> {
  return (t as HierarchyObjectCollection<Hierarchical>).isHierarchyCollection
}

export class HierarchyObjectCollection<T extends Hierarchical > implements Map<string, Hierarchical>, Serializable {
  private readonly items: Map<string, Hierarchical>
  readonly isHierarchyCollection: boolean = true
  t!: new() => T

  constructor () {
    this.items = new Map<string, Hierarchical>()
  }

  read (o: any, parent?: any): this {
    this.items.clear()
    if (typeof (o) === 'string') {
      o = JSON.parse(o)
    }
    if (!Array.isArray(o)) {
      if (Object.keys(o).length === 0) {
        return this
      }
      throw new Error('invalid data: ' + JSON.stringify(o))
    }
    o.forEach((src: any) => {
      const item = itemFromAny(src)
      item.parent = parent
      const unk = item as unknown
      this.set(item.id, unk as T)
    })
    return this
  }

  save (): any {
    const result = new Array<T>()
    this.items.forEach((item: Hierarchical) => {
      result.push(item.save())
    })
    return result
  }

  static load (o: any): HierarchyObjectCollection<Item> {
    if (typeof o === 'string') {
      o = JSON.parse(o)
    }
    const c = new HierarchyObjectCollection<Item>()
    c.read(o)
    return c
  }

  clear (): void {
    this.items.clear()
  }

  delete (key: string): boolean {
    return this.items.delete(key)
  }

  getFlatMap (target?: Map<string, T>): Map<string, T> {
    if (target == null) {
      target = new Map<string, T>()
    }
    this.items.forEach((value: Hierarchical, key: string, map: Map<string, Hierarchical>) => {
      if (isHierarchyObjectCollection(value)) {
        value.children.getFlatMap(target)
      } else {
        const item = value as T
        if (target != null) {
          target.set(item.path, item)
        }
        item.children.getFlatMap(target)
      }
    })
    return target
  }

  forAny (callbackfn: (value: Hierarchical, key: string, map: Map<string, Hierarchical>) => void, thisArg?: any): void {
    const map = this.getFlatMap()
    map.forEach(callbackfn, thisArg)
  }

  forEach (callbackfn: (value: Hierarchical, key: string, map: Map<string, Hierarchical>) => void, thisArg?: any): void {
    this.items.forEach(callbackfn, thisArg)
  }

  get (key: string): Hierarchical | undefined {
    let path = ''
    const i = key.indexOf(PATH_SEPARATOR)
    if (i > -1) {
      path = key.substring(i + 1)
      key = key.substring(0, i)
    }
    const r = this.items.get(key)
    if ((r != null) && path !== '') {
      const v = r.children.get(path)
      if (v != null) {
        return v as T
      }
      return undefined
    }
    return r
  }

  add (key: string, item: T): void {
    let path = ''
    const i = key.indexOf(PATH_SEPARATOR)
    if (i > -1) {
      path = key.substring(i + 1)
      key = key.substring(0, i)
    }
    if (path !== '') {
      let r: Hierarchical | undefined
      if (!this.items.has(key)) {
        r = new HierarchyObject(key)
        this.items.set(key, r)
      }
      r = this.items.get(key)
      if ((r != null) && path !== '') {
        r.children.add(path, item)
      }
      return
    }
    this.items.set(key, item)
  }

  has (key: string): boolean {
    let path = ''
    const i = key.indexOf(PATH_SEPARATOR)
    if (i > -1) {
      path = key.substring(i + 1)
      key = key.substring(0, i)
    }
    const r = this.items.get(key)
    if ((r != null) && path !== '') {
      return r.children.has(key)
    }
    return this.items.has(key)
  }

  set (key: string, value: T): this {
    if (key.includes(PATH_SEPARATOR)) {
      throw new Error('set can not be used with pathes ("' + key + '")')
    }
    this.items.set(key, value)
    return this
  }

  get size (): number {
    return this.items.size
  }

  get deepSize (): number {
    return this.getFlatMap().size
  }

  entries (): IterableIterator<[string, Hierarchical]> {
    return this.items.entries()
  }

  keys (): IterableIterator<string> {
    return this.items.keys()
  }

  pathes (): IterableIterator<string> {
    return this.getFlatMap().keys()
  }

  values (): IterableIterator<Hierarchical> {
    return this.items.values()
  }

  [Symbol.iterator] (): IterableIterator<[string, Hierarchical]> {
    return this.items[Symbol.iterator]()
  }

  [Symbol.toStringTag]: string = 'ItemCollextion'
}
