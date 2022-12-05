import { Context } from './context';
import { Message } from './message';

describe('testing Base class ', () => {
    test('empty text should be rejected', () => {
        expect(() => { let test = new Message("test", "") }).toThrow()
    });
    test('empty trimed text should be rejected', () => {
        expect(() => { let test = new Message("test", "  ") }).toThrow()
    });
    test('accept valid text ', () => {
        expect(() => { let test = new Message("test", "some test") })
    });
    test('to string ', () => {
        let ctx = new Context();
        ctx.setNumber("number", 10000.10);
        let test = new Message("test", "Number value: ")
        expect(test.toString()).toBe(test.render(ctx));
    });
    test('render with simple context ', () => {
        let ctx = {"number": 10000.10};
        let test = new Message("test", "Number value: {number}")
        expect(test.render(ctx)).toBe("Number value: 10000.1");
    });
    
    test('render de-de ', () => {
        let test = new Message("test", "Number value: {number}")
        let rendered = test.render({"number": 100000.10});
        expect(rendered).toBe("Number value: 100000.1");
    });

    test('render de-de ', () => {
        let ctx = new Context(new Intl.Locale("de-DE"));
        ctx.setNumber("number", 10000.10);
        let test = new Message("test", "Number value: {number}")
        let rendered = test.render(ctx);
        expect(rendered).toBe("Number value: 10.000,10");

        ctx.setPercent("percent", 0.95);
        test = new Message("test", "Percent value: {percent}")
        rendered = test.render(ctx);
        expect(rendered).toMatch(/Percent value: 95\s%/);

        ctx.setCurrency("currency", 50123.95, "EUR");
        test = new Message("test", "Currency value: {currency}")
        rendered = test.render(ctx);
        expect(rendered).toMatch(/Currency value: 50.123,95\s€/);
    });
    test('render en-us', () => {
        let ctx = new Context(new Intl.Locale("en-US"));
        ctx.setNumber("number", 10000.10);
        let test = new Message("test", "Number value: {number}")
        let rendered = test.render(ctx);
        expect(rendered).toBe("Number value: 10,000.10");

        ctx.setPercent("percent", 0.95);
        test = new Message("test", "Percent value: {percent}")
        rendered = test.render(ctx);
        expect(rendered).toBe("Percent value: 95%");

        ctx.setCurrency("currency", 50123.95, "USD");
        test = new Message("test", "Currency value: {currency}")
        rendered = test.render(ctx);
        expect(rendered).toBe("Currency value: $50,123.95");
    });

    test('serialization', () => {
        let message = new Message("test", "a test", "EN");
        message.setTranslation("DE", "ein Test");
        let obj = message.save();

        expect(obj["id"]).toBe(message.id);
        expect(obj["translations"]).toBeDefined();
        expect(obj["translations"]["DE"]).toBe("ein Test");

        let read = Message.load(obj);
        expect(read.id).toBe(message.id);
        expect(read.getTranslation("DE")).toBe("ein Test");
    });
});
