import { expect } from '@jest/globals'
import { isItem, isQuestion } from '../base/guards'

expect.extend({
  toMatchQuestion (received, other) {
    if (!(isQuestion(received))) {
      throw new Error('Target must be a question')
    }
    if (!(isQuestion(other))) {
      throw new Error('Source must be a question')
    }

    const a = JSON.stringify(received.save())
    const b = JSON.stringify(other.save())
    return {
      message: () =>
        'expected questions to equal',
      pass: a === b
    }
  }
})

expect.extend({
  toMatchItem (received, other) {
    if (!(isItem(received))) {
      throw new Error('Target must be an item')
    }
    if (!(isItem(other))) {
      throw new Error('Source must be an item')
    }

    const a = JSON.stringify(received.save())
    const b = JSON.stringify(other.save())
    return {
      message: () =>
        'expected items to equal',
      pass: a === b
    }
  }
})
