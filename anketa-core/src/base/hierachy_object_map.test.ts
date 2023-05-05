import { CatalogObject } from '../catalog_object'
import { Group } from '../group'
import { itemFromAny } from '../item_factory'
import { OpenQuestion } from '../open_question'
import { HierarchyObject, HierarchyObjectMap } from './hierarchy'
import { type Item } from './types'

describe('testing HierarchyObjectMap class ', () => {
  test('constructor', () => {
    const col = new HierarchyObjectMap<Item>()
    expect(col).toBeInstanceOf(HierarchyObjectMap)
  })

  test('collection operations', () => {
    const col = new HierarchyObjectMap<Item>()
    expect(col.size).toBe(0)
    const root = new CatalogObject('root', 'Catalog')
    col.set('root', root)

    const group = new Group('group', 'Group')
    root.addChild(group)

    const item1 = new OpenQuestion('item1', 'item1')
    group.addChild(item1)
    const item2 = new OpenQuestion('item2', 'item2')
    group.addChild(item2)
    const item3 = new OpenQuestion('item3', 'item3')
    root.addChild(item3)

    expect(col.size).toBe(1)
    expect(root.children.size).toBe(2)
    expect(col.deepSize).toBe(5)

    expect(col.get('root.group.item1')).toBe(item1)
    expect(col.get('root.item3')).toBe(item3)

    expect(() => { group.addChild(item3) }).toThrow()
  })

  test('serialization', () => {
    HierarchyObject.resolver = itemFromAny
    const col = new HierarchyObjectMap<Item>()
    const root = new CatalogObject('root', 'Catalog')
    col.set('root', root)
    const group = new Group('group', 'Group')
    root.addChild(group)
    const item1 = new OpenQuestion('item1', 'item1')
    group.addChild(item1)
    const item2 = new OpenQuestion('item2', 'item2')
    group.addChild(item2)
    const item3 = new OpenQuestion('item3', 'title')
    root.addChild(item3)

    const ser = col.save()
    col.read(ser)

    expect(col.get('root.item3')).toBeInstanceOf(OpenQuestion)
    expect(item1.path).toBe('root.group.item1')

    expect(() => { HierarchyObjectMap.load(undefined) }).toThrow()
    expect(HierarchyObjectMap.load('{  }')).toBeInstanceOf(HierarchyObjectMap)
  })
})
