import { OpenQuestion, Group, itemFromAny, Translation } from '.';

describe('testing ItemFactory ', () => {
 
  test('serialize', () => {
    let group = new Group("test", "test");
    let child = new OpenQuestion("child", "child");
    child.attributes.set("attr", "attrval");
    group.addChild(child);

    let child2 = new OpenQuestion("child2", new Translation( "EN", "some test")  );
    child2.attributes.set("attr2", "attrval2");
    group.addChild(child2);

    // roundtrip serialization
    let ser = group.save();
    let read = itemFromAny(ser);
    // should be same as source
    expect(read).toMatchObject(group);
  });

});
