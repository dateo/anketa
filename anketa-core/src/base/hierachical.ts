import { type Identifiable, PathSegment } from './identifiable'
import { HierarchyObjectCollection, PATH_SEPARATOR } from './hierarchy_item_collection'
import { type Serializable } from './serializable'

export interface Hierarchical extends Identifiable, Serializable {
  path: string
  parent: Hierarchical | undefined
  children: HierarchyObjectCollection<Hierarchical>
  inPath: (path: string) => boolean
}

export function isHierarchyObject (t: Hierarchical): t is HierarchyObject<Hierarchical> {
  return (t as HierarchyObject<Hierarchical>).isHierarchyObject
}

export class HierarchyObject<T extends Hierarchical> extends PathSegment implements Hierarchical {
  parent: T | undefined
  children: HierarchyObjectCollection<T>
  readonly isHierarchyObject: boolean = true

  constructor (id: string) {
    super(id)
    this.children = new HierarchyObjectCollection()
  }

  public read (o: any): this {
    this.children.clear()
    if (Object.prototype.hasOwnProperty.call(o, 'id')) {
      this._id = o.id
    } else {
      throw new Error('id is missing')
    }
    if (Object.prototype.hasOwnProperty.call(o, 'children')) {
      this.children.read(o.children, this)
      this.children.forEach((value: Hierarchical, key: string) => {
        value.parent = this
      })
    }
    return this
  }

  public save (): any {
    const result = {
      id: this.id
    } as any
    if (this.children.size > 0) {
      result.children = this.children.save()
    }
    return result
  }

  public addChild (item: T): void {
    if (item.parent != null) {
      throw new Error("item '" + item.id + "' has alerady a parent")
    }
    this.children.set(item.id, item)
    item.parent = this
  }

  public containsChild (child: T | string): boolean {
    let id: string
    if (typeof (child) === 'string') {
      id = child
    } else {
      id = child.id
    }
    return this.children.has(id)
  }

  public inPath (path: string): boolean {
    return ((this.path === path) || (path.startsWith(this.path + PATH_SEPARATOR)))
  }

  public removeChild (child: T | string): void {
    let id: string
    if (typeof (child) === 'string') {
      id = child
    } else {
      if (child.parent == null) {
        throw new Error('not a child')
      }
      if (child.parent !== this) {
        throw new Error('child of another item')
      }
      id = child.id
    }

    if (!this.children.has(id)) {
      throw new Error('not a child of this')
    }

    if (typeof (child) === 'string') {
      const oldChild = this.children.get(id)
      if (oldChild != null) {
        oldChild.parent = undefined
      }
    } else {
      child.parent = undefined
    }
    this.children.delete(id)
  }

  get path (): string {
    let p: T | undefined = this.parent
    let path = this.id
    while (p != null) {
      path = p.id + PATH_SEPARATOR + path
      p = p.parent as T | undefined
    }
    return path
  }
}
