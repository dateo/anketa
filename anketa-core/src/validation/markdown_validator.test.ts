import { ValidatorType } from '../base';
import { Fact } from '../base/fact';
import { DefaultCatalog } from '../default_catalog';
import { ExecutionContext } from '../runtime/execution_context';
import { MarkdownValidator } from './markdown_validator';

describe('testing MarkdownValidator class', () => {
  test('pattern', () => {
    const validator = new MarkdownValidator();
    expect(validator.type).toBe(ValidatorType.Markdown);
  });

  test('validate', () => {
    const ctx = new ExecutionContext(DefaultCatalog.instance);
    const validator = new MarkdownValidator();
    expect(
      validator.validate(
        ctx,
        new Fact(`# Heading 1

    text

    ## Heading 2

    more text

    [ ] check me
`)
      ).valid
    ).toBe(true);
  });

  test('invalidate', () => {
    const ctx = new ExecutionContext(DefaultCatalog.instance);
    const validator = new MarkdownValidator();
    expect(
      validator.validate(
        ctx,
        new Fact(`# Heading 1

      text

    ## Heading 2

    more text

       [] check me

       *csadcds**`)
      ).valid
    ).toBe(true);
  });

  test('serialization', () => {
    const validator = new MarkdownValidator();
    const obj = validator.save();
    const read = new MarkdownValidator();
    read.read(obj);
    expect(read).toEqual(validator);
  });
});
