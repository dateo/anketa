import { OpenQuestion, Catalog, Group, ItemType } from './';

describe('testing Item class ', () => {
  test('empty id should be rejected', () => {
    expect(() => { let item = new OpenQuestion("", "title") }).toThrow();
  });
  test('invalid title path should be rejected', () => {
    expect(() => { let item = new OpenQuestion("open1", ".title.") }).toThrow();
  });

  test('constructors', () => {
    let item = new OpenQuestion("item", "title");
    expect(item.id).toBe("item");
    expect(item.title.toString()).toEqual("title");
    expect(item.type).toBe(ItemType.Question);

    item = new OpenQuestion("item", "title");
    expect(item.id).toBe("item");
    expect(item.title.toString()).toEqual("title");
    expect(item.type).toBe(ItemType.Question);
  });


  test('remove child', () => {
    let item = new OpenQuestion("test", "test");
    let child = new OpenQuestion("child", "child");
    expect(() => { item.removeChild(child); }).toThrow();
    child.parent = item;
    expect(() => { item.removeChild(child); }).toThrow();

    child = new OpenQuestion("child", "child");
    item.addChild(child);

    expect(item.containsChild(child)).toBe(true);
    expect(item.containsChild(child.id)).toBe(true);
    expect(item.containsChild("dope")).toBe(false);
    expect(() => { item.removeChild("dope") }).toThrow();
    expect(item.removeChild(child));
  });

  test('double assing child', () => {
    let item = new Catalog("test", "test");
    let parent = new Group("parent", "parent");
    let child = new OpenQuestion("child", "child");
    parent.addChild(child);
    expect(() => {
      item.addChild(child);
    }).toThrow()
  });
  test('assing child', () => {
    let item = new Group("test", "test");
    let child = new OpenQuestion("child", "child");
    expect(() => {
      item.addChild(child);
    })
  });

 
});
