import { hasUncaughtExceptionCaptureCallback } from 'process';
import { Message } from './i18n/message';
import { Item, ItemType } from './item'

describe('testing Item class ', () => {
  test('empty id should be rejected', () => {
    expect(() => { let item = new Item("", ItemType.Question, new Message("item", "item")) }).toThrow()
  });
  test('constructors', () => {
    let item = new Item("item", ItemType.Question, new Message("title", "title"));
    expect(item.id).toBe("item");
    expect(item.title.toString()).toEqual("title");
    expect(item.type).toBe(ItemType.Question);

    item = new Item("item", ItemType.Question, "title");
    expect(item.id).toBe("item");
    expect(item.title.toString()).toEqual("title");
    expect(item.type).toBe(ItemType.Question);
  });


  test('remove child', () => {
    let item = new Item("test", ItemType.Question, "test");
    let child = new Item("child", ItemType.Question, "child");
    expect(() => { item.removeChild(child); }).toThrow();
    child.parent = item;
    expect(() => { item.removeChild(child); }).toThrow();

    child = new Item("child", ItemType.Question, "child");
    item.addChild(child);

    expect(item.containsChild(child)).toBe(true);
    expect(item.containsChild(child.id)).toBe(true);
    expect(item.containsChild("dope")).toBe(false);
    expect(() => { item.removeChild("dope") }).toThrow();
    expect(item.removeChild(child));
  });

  test('double assing child', () => {
    let item = new Item("test", ItemType.Question, "test");
    let parent = new Item("parent", ItemType.Catalog, "parent");
    let child = new Item("child", ItemType.Choice, "child");
    parent.addChild(child);
    expect(() => {
      item.addChild(child);
    }).toThrow()
  });
  test('assing child', () => {
    let item = new Item("test", ItemType.Question, "test");
    let child = new Item("child", ItemType.Choice, "child");
    expect(() => {
      item.addChild(child);
    })
  });
});
