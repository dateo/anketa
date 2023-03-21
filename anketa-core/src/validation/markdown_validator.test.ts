import { ExecutionContext, Fact, Catalog, ValidatorType, MarkdownValidator } from '..'

describe('testing MarkdownValidator class', () => {
  test('pattern', () => {
    const validator = new MarkdownValidator()
    expect(validator.type).toBe(ValidatorType.Markdown)
  })

  test('validate', () => {
    const ctx = new ExecutionContext(Catalog.default)
    const validator = new MarkdownValidator()
    expect(validator.validate(ctx, new Fact(`# Heading 1

    text

    ## Heading 2

    more text

    [ ] check me
`)).valid).toBe(true)
  })

  test('invalidate', () => {
    const ctx = new ExecutionContext(Catalog.default)
    const validator = new MarkdownValidator()
    expect(validator.validate(ctx, new Fact(`# Heading 1

      text

    ## Heading 2

    more text

       [] check me

       *csadcds**`)).valid).toBe(true)
  })

  test('serialization', () => {
    const validator = new MarkdownValidator()
    const obj = validator.save()
    const read = new MarkdownValidator()
    read.read(obj)
    expect(read).toEqual(validator)
  })
})
