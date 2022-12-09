import { json } from 'stream/consumers';
import { I18nContext, Message, GlobalMessages, MessageCollection } from '..';
import YAML from 'yaml'

describe('testing MessageCollection class ', () => {
    test('default entries', () => {
        expect(GlobalMessages.get("default.library")?.toString()).toBe("anketa");
    });

    test('serialization', () => {
        let ser = GlobalMessages.save();
        let loaded = new MessageCollection(GlobalMessages.i18nContext);
        loaded.read(ser);
        expect(GlobalMessages.get("default.library")?.toString()).toBe("anketa");
        expect(loaded.get("default.library")?.toString()).toBe("anketa");
        expect(loaded.items).toEqual(GlobalMessages.items);
    });

});
