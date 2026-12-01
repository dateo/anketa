/* eslint-disable @typescript-eslint/no-unused-vars */
import { I18nContext, Message } from './message_context';

describe('testing Base class ', () => {
  test('empty text should be rejected', () => {
    expect(() => {
      const test = new Message('test', '');
    }).toThrow();
  });
  test('empty trimed text should be rejected', () => {
    expect(() => {
      const test = new Message('test', '  ');
    }).toThrow();
  });
  test('accept valid text ', () => {
    expect(() => {
      const test = new Message('test', 'some test');
    });
  });
  test('to string ', () => {
    const ctx = new I18nContext();
    ctx.setNumber('number', 10000.1);
    const test = new Message('test', 'Number value: ');
    expect(test.toString()).toBe(test.render(ctx));
  });
  test('render with simple context ', () => {
    const ctx = { number: 10000.1 };
    const test = new Message('test', 'Number value: {number}');
    expect(test.render(ctx)).toBe('Number value: 10000.1');
  });

  test('render de-de ', () => {
    const test = new Message('test', 'Number value: {number}');
    const rendered = test.render({ number: 100000.1 });
    expect(rendered).toBe('Number value: 100000.1');
  });

  test('render de-de ', () => {
    const ctx = new I18nContext(new Intl.Locale('de-DE'));
    ctx.setNumber('number', 10000.1);
    let test = new Message('test', 'Number value: {number}');
    let rendered = test.render(ctx);
    expect(rendered).toBe('Number value: 10.000,10');

    ctx.setPercent('percent', 0.95);
    test = new Message('test', 'Percent value: {percent}');
    rendered = test.render(ctx);
    expect(rendered).toMatch(/Percent value: 95\s%/);

    ctx.setCurrency('currency', 50123.95, 'EUR');
    test = new Message('test', 'Currency value: {currency}');
    rendered = test.render(ctx);
    expect(rendered).toMatch(/Currency value: 50.123,95\s€/);
  });
  test('render en-us', () => {
    const ctx = new I18nContext(new Intl.Locale('en-US'));
    ctx.setNumber('number', 10000.1);
    let test = new Message('test', 'Number value: {number}');
    let rendered = test.render(ctx);
    expect(rendered).toBe('Number value: 10,000.10');

    ctx.setPercent('percent', 0.95);
    test = new Message('test', 'Percent value: {percent}');
    rendered = test.render(ctx);
    expect(rendered).toBe('Percent value: 95%');

    ctx.setCurrency('currency', 50123.95, 'USD');
    test = new Message('test', 'Currency value: {currency}');
    rendered = test.render(ctx);
    expect(rendered).toBe('Currency value: $50,123.95');
  });

  test('serialization', () => {
    const message = new Message('test', 'a test', 'en');
    message.setTranslation('de', 'ein Test');
    const obj = message.save();

    expect(obj.en).toBe('a test');
    expect(obj.de).toBe('ein Test');

    const read = Message.load(obj);
    expect(read.getTranslation('de')).toBe('ein Test');
  });
});
