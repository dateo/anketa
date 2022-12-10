import { OpenQuestion, Group, itemFromAny, Translation } from '.'

describe('testing ItemFactory ', () => {
  test('serialize', () => {
    const group = new Group('test', 'test')
    const child = new OpenQuestion('child', 'child')
    child.attributes.set('attr', 'attrval')
    group.addChild(child)

    const child2 = new OpenQuestion('child2', new Translation('EN', 'some test'))
    child2.attributes.set('attr2', 'attrval2')
    group.addChild(child2)

    // roundtrip serialization
    const ser = group.save()
    const read = itemFromAny(ser)
    // should be same as source
    expect(read).toMatchObject(group)
  })
})
