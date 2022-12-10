 /* eslint-disable */ 
import { GlobalMessages, MessageCollection } from '..'

describe('testing MessageCollection class ', () => {
  test('default entries', () => {
    expect(GlobalMessages.get('default.library')?.toString()).toBe('anketa')
  })

  test('serialization', () => {
    const ser = GlobalMessages.save()
    const loaded = new MessageCollection(GlobalMessages.i18nContext)
    loaded.read(ser)
    expect(GlobalMessages.get('default.library')?.toString()).toBe('anketa')
    expect(loaded.get('default.library')?.toString()).toBe('anketa')
    expect(loaded.items).toEqual(GlobalMessages.items)
  })
})
