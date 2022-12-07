import { HierarchyObjectCollection, OpenQuestion, Catalog, Group, Item  } from '../';

describe('testing HierarchyObjectCollection class ', () => {
    test('constructor', () => {
        let col = new HierarchyObjectCollection<Item>();
        expect(col).toBeInstanceOf(HierarchyObjectCollection);
    });

    test('collection operations', () => {
        let col = new HierarchyObjectCollection<Item>();
        expect(col.size).toBe(0);
        let root = new Catalog("root", "Catalog");
        col.set("root", root);

        let group = new Group("group", "Group");
        root.addChild(group);

        let item1 = new OpenQuestion("item1", "item1");
        group.addChild(item1);
        let item2 = new OpenQuestion("item2", "item2");
        group.addChild(item2);
        let item3 = new OpenQuestion("item3", "item3");
        root.addChild(item3);

        expect(col.size).toBe(1);
        expect(root.children.size).toBe(2);
        expect(col.deepSize).toBe(5);

        expect(col.get("root.group.item1")).toBe(item1);
        expect(col.get("root.item3")).toBe(item3);

        expect(() => { group.addChild(item3) }).toThrow();
    });

    test('serialization', () => {
        let col = new HierarchyObjectCollection<Item>();
        let root = new Catalog("root", "Catalog");
        col.set("root", root);
        let group = new Group("group", "Group");
        root.addChild(group);
        let item1 = new OpenQuestion("item1", "item1");
        group.addChild(item1);
        let item2 = new OpenQuestion("item2",  "item2");
        group.addChild(item2);
        let item3 = new OpenQuestion("item3","title");
        root.addChild(item3);

        let ser = col.save();
        col.read(ser);

        expect(col.get("root.item3")).toBeInstanceOf(OpenQuestion);
        expect(item1.path).toBe("root.group.item1");

        expect(() => { HierarchyObjectCollection.load(undefined) }).toThrow();
        expect(HierarchyObjectCollection.load("{  }")).toBeInstanceOf(HierarchyObjectCollection);
    });
});
