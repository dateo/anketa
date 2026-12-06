import { Fact } from '../base/fact';
import { I18nContext } from './message_context';

// issue #9: a computed answer without its inputs is null and must not break rendering
describe('empty answers', () => {
  test('render() returns an empty string for null', () => {
    expect(new I18nContext('de-DE').render(null)).toBe('');
    expect(I18nContext.Global.render(null)).toBe('');
  });

  test('a null fact is saved like an unanswered one', () => {
    expect(new Fact(null as never).save()).toBeNull();
  });
});
