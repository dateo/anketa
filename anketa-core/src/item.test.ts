import { Text } from './i18n/text';
import { Item } from './item'

describe('testing Base class ', () => {
  test('empty id should be rejected', () => {
    expect( () => {let item =  new Item("", "item", new Text("item", "item")  )}).toThrow()
  });
  test('empty type should be rejected', () => {
    expect( () => {let item =  new Item("item","",  new Text("item", "item")  )}).toThrow()
  });
  test('remove non assigend child', () => {
    let item = new Item("test", "test", "test");
    let child = new Item("child", "child", "child");
    expect( () => {
      item.removeChild(child);
    }).toThrow()
  });
  test('double assing child', () => {
    let item = new Item("test", "test", "test");
    let parent = new Item("parent", "parent", "parent");
    let child = new Item("child", "child", "child");
    parent.addChild(child);
    expect( () => {
      item.addChild(child);
    }).toThrow()
  });
  test('assing child', () => {
    let item = new Item("test", "test", "test");
    let child = new Item("child", "child", "child");
    expect( () => {
      item.addChild(child);
    })
  });
});
