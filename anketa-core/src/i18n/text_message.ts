import { validPath } from '../base'
import { Message, Translation, type Translations } from './message'

export type TextMessage = Translation | Translations | Message | string
export type Options = string | Map<string, TextMessage>

export function validText (text: TextMessage): boolean {
  if (typeof (text) === 'string') {
    return validPath.test(text)
  } else if (text instanceof Message) {
    return validPath.test(text.id)
  } else if (text instanceof Translation) {
    return true
  } else if (Array.isArray(text)) {
    return text.length > 0
  }
  return false
}

export function matchesLanguage (msg: TextMessage, language: string, strict?: boolean): boolean {
  if (msg instanceof Message) {
    try {
      msg.getTranslation(language, true)
      return true
    } catch {
      return false
    }
  }
  if (msg instanceof Translation) {
    return msg.language.toLowerCase() === language.toLowerCase()
  }
  return false
}

export function saveTextMessage (msg: TextMessage): any {
  if (typeof msg === 'string') {
    return msg
  } else if (msg instanceof Message) {
    return msg.save()
  } else if (msg instanceof Translation) {
    return msg.save()
  } else if (Array.isArray(msg)) {
    return msg
  }
  throw new Error('Unsupport message')
}

export function readTextMessage (o: any, path: string): TextMessage {
  if (typeof o === 'string') {
    return o
  }
  if (!o) {
    throw new Error('Can not read text message from undefined')
  }

  if (Array.isArray(o)) {
    const t = new Array<Translation>()
    o.forEach((trans: Translation) => {
      t.push(new Translation(trans.language, trans.message))
    })
    return t
  }
  if (Object.prototype.hasOwnProperty.call(o, 'id')) {
    const msg = Message.load(o)
    msg.id = path
    return msg
  }

  const t = new Translation('_t_m_p_', '')
  t.read(o)
  return t
}
