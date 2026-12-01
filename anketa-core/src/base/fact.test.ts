import moment from 'moment';
import { I18nContext } from '../i18n/message_context';
import { Fact } from './fact';
import { NumberFact } from './typed_facts';

describe('testing Fact', () => {
  test('constructor', () => {
    let fact: Fact<any> = new Fact('text');
    expect(fact.raw).toBe('text');
    expect(fact.toString()).toBe('text');

    fact = new NumberFact(100);
    expect(fact.raw).toBe(100);
    expect(fact.toString()).toBe('100');

    fact = new NumberFact(1000);
    expect(fact.raw).toBe(1000);
    expect(fact.toString()).toBe('1000');
    expect(fact.render(new I18nContext('en-US'))).toBe('1,000');
    expect(fact.render(new I18nContext('de-de'))).toBe('1.000');

    fact = new Fact();
    expect(fact.raw).toBe(undefined);
    expect(fact.toString()).toBe('');

    const now = new Date();
    const factDate = new Fact<Date>(now);
    expect(factDate.getMomentValue(new I18nContext('en-US')).unix()).toBe(
      Math.floor(now.getTime() / 1000)
    );
    expect(factDate.getMomentValue(new I18nContext('de-DE')).unix()).toBe(
      Math.floor(now.getTime() / 1000)
    );

    const factArray = new Fact<string[]>(['1', '2']);
    expect(factArray.toString()).toBe('1, 2');
  });

  test('simple serialization', () => {
    {
      const fact = new Fact('text');
      const obj = fact.save();
      const read = new Fact();
      read.read(obj);
      expect(read).toEqual(fact);
    }

    {
      const fact = new Fact(1);
      const obj = fact.save();
      const read = new Fact();
      read.read(obj);
      expect(read).toEqual(fact);
    }
    {
      const fact = new Fact(1.5);
      const obj = fact.save();
      const read = new Fact();
      read.read(obj);
      expect(read).toEqual(fact);
    }

    {
      const fact = new Fact(moment().date());
      const obj = fact.save();
      const read = new Fact();
      read.read(obj);
      expect(read).toEqual(fact);
    }

    {
      const fact = new Fact(undefined);
      const obj = fact.save();
      const read = new Fact();
      read.read(obj);
      expect(read).toEqual(fact);
    }
  });

  test('stored strings become dates only when asked (Date questions)', () => {
    for (const v of ['2024', '1000', '2024-05-01T10:00:00Z']) {
      expect(new Fact().read({ value: v }).raw).toBe(v);
      expect(new Fact().read({ value: v }, true).raw).toBeInstanceOf(Date);
    }
    expect(new Fact().read({ value: '05/01/2024' }, true).raw).toBe('05/01/2024');
  });
});
