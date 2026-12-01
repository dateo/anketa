/* eslint-disable */
import { MessageCollection } from './message_context';

describe('testing MessageCollection class ', () => {
  test('default entries', () => {
    expect(MessageCollection.Global.get('default.library')?.toString()).toBe('anketa');
  });

  test('serialization', () => {
    const ser = MessageCollection.Global.save();
    const loaded = new MessageCollection();
    loaded.read(ser);
    expect(MessageCollection.Global.get('default.library')?.toString()).toBe('anketa');
    expect(loaded.get('default.library')?.toString()).toBe('anketa');
    expect(loaded.items).toEqual(MessageCollection.Global.items);
  });
});
