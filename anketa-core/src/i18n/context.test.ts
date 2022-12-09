import { I18nContext, Value } from '../';

describe('testing Base class ', () => {
    test('empty default locale to be en-US', () => {
        expect(I18nContext.fallbackLocale.baseName).toBe("en-US");
        expect(I18nContext.fallbackLocale.language).toBe("en");
    });
    test('test de-DE constructor', () => {
        let ctx = new I18nContext("de-DE");
        expect(ctx.locale.baseName).toBe("de-DE");
        expect(ctx.locale.language).toBe("de");
        expect(ctx.language).toBe("de");
        expect(ctx.numberGroupSeparator).toBe(".");
        expect(ctx.numberFractionSeparator).toBe(",");
        expect(ctx.parseInt("10.000")).toBe(10000);
        expect(ctx.parseFloat("10.000,23")).toBe(10000.23);
        expect(ctx.parseInt("x")).toBe(Number.NaN);
    });

    test('test de-DE constructor', () => {
        let ctx = new I18nContext("en-US");
        expect(ctx.locale.baseName).toBe("en-US");
        expect(ctx.locale.language).toBe("en");
        expect(ctx.language).toBe("en");
        expect(ctx.numberGroupSeparator).toBe(",");
        expect(ctx.numberFractionSeparator).toBe(".");
        expect(ctx.parseInt("10,000")).toBe(10000);
        expect(ctx.parseFloat("10,000.23")).toBe(10000.23);
        expect(ctx.parseInt("x")).toBe(Number.NaN);
    });

    test('empty locale should result in default locale', () => {
        expect(I18nContext.fallbackLocale.baseName).toBe("en-US");
        let ctx = new I18nContext();
        expect(ctx.locale.baseName).toBe(I18nContext.fallbackLocale.baseName);
    });

    test('getter and setter work as expected', () => {
        let ctx = new I18nContext();
        expect(ctx.size).toBe(0);
        ctx.set("text", "text");
        expect(ctx.size).toBe(1);
        expect(ctx.has("text"));
        expect(ctx.get("text")).toBe("text");
        ctx.set("text", "text");
        expect(ctx.size).toBe(1);
        expect(ctx.has("text"));
        ctx.set("text2", "text");
        expect(ctx.size).toBe(2);
        expect(ctx.has("text2"));
        expect(ctx.delete("text")).toBe(true);
        expect(ctx.size).toBe(1);
        expect(ctx.delete("text")).toBe(false);

        ctx.forEach((v: Value, k: string, map: Map<string, Value>) => {
            expect(k).toBe("text2");
            expect(v).toBe("text");
        })

        ctx.clear();
        expect(ctx.size).toBe(0);
        expect(ctx.has("test")).toBe(false);
        expect(ctx.get("test")).toBe(undefined);

        ctx.setNumber("number", 1);
        expect(ctx.size).toBe(1);
        expect(ctx.has("number"));
        let val = ctx.get("number");
        expect(typeof val == "function").toBe(true);
        expect(typeof val == "function" && val() || undefined).toBe("1");
        expect(typeof val == "function" && val(true) || undefined).toBe(1);

        ctx.setNumber("number", 1);
        expect(ctx.size).toBe(1);
        expect(ctx.has("number"));
        ctx.setNumber("number2", 2);
        expect(ctx.size).toBe(2);
        expect(ctx.has("number2"));

        ctx.clear();

        expect(ctx.size).toBe(0);
        ctx.setCurrency("currency", 100, "USD");
        expect(ctx.size).toBe(1);
        expect(ctx.has("currency"));
        ctx.setCurrency("currency", 100, "USD");
        expect(ctx.size).toBe(1);
        expect(ctx.has("currency"));
        ctx.setCurrency("currency2", 200, "USD");
        expect(ctx.size).toBe(2);
        expect(ctx.has("currency2"));

        val = ctx.get("currency");
        expect(typeof val == "function").toBe(true);
        expect(typeof val == "function" && val(true) || undefined).toBe(100);

        ctx.delete("currency");
        expect(ctx.size).toBe(1);

        ctx.clear();
        expect(ctx.size).toBe(0);

        ctx.setPercent("percent", 1);
        expect(ctx.size).toBe(1);
        expect(ctx.has("percent"));
        ctx.setPercent("percent", 1);
        expect(ctx.size).toBe(1);
        expect(ctx.has("percent"));
        ctx.setPercent("percent2", 2);
        expect(ctx.size).toBe(2);
        expect(ctx.has("percent2"));
        val = ctx.get("percent");
        expect(typeof val == "function").toBe(true);
        expect(typeof val == "function" && val(true) || undefined).toBe(1);

        ctx.delete("percent");
        expect(ctx.size).toBe(1);
        ctx.clear();
        expect(ctx.size).toBe(0);
    });

    test('german formatting', () => {
        let ctx = new I18nContext("de-DE");
        expect(ctx.formatNumber(1234567.89, {})).toBe("1.234.567,89")
        expect(ctx.formatNumber(1234567.89, { style: "decimal", useGrouping: false })).toBe("1234567,89")
        expect(ctx.formatCurrency(1234567.89, "EUR")).toMatch(/1.234.567,89\s€/)
        expect(ctx.formatPercent(0.75)).toMatch(/75\s\%/)
    });

    test('en us formatting', () => {
        let ctx = new I18nContext("en-US");
        expect(ctx.formatNumber(1234567.89, {})).toBe("1,234,567.89")
        expect(ctx.formatNumber(1234567.89, { style: "decimal", useGrouping: false })).toBe("1234567.89")
        expect(ctx.formatCurrency(1234567.89, "USD")).toBe("$1,234,567.89")
        expect(ctx.formatPercent(0.75)).toBe("75%")
    });

    test('call not implemented functions', () => {
        let ctx = new I18nContext();

        expect(ctx.values).toThrow();
        expect(ctx.keys).toThrow();
        expect(ctx.entries).toThrow();
    });
});