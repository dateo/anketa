import { Answer, I18nContext } from '..'

describe('testing Answer', () => {
  test('constructor', () => {

    let answer = new Answer("text")
    expect(answer.raw).toBe("text")
    expect(answer.toString()).toBe("text")

    answer = new Answer(100)
    expect(answer.raw).toBe(100)
    expect(answer.toString()).toBe("100")

    answer = new Answer(1000)
    expect(answer.raw).toBe(1000)
    expect(answer.toString()).toBe("1000")
    expect(answer.render(new I18nContext('en-US'))).toBe("1,000")
    expect(answer.render(new I18nContext('de-de'))).toBe("1.000")

    answer = new Answer()
    expect(answer.raw).toBe(undefined)
    expect(answer.toString()).toBe("")

    answer = new Answer(["1", "2"])
    expect(answer.toString()).toBe("1, 2")

  })
})

