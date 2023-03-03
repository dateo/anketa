import { MessageCollection, type TextMessage } from '.'
import { Translation, type Translations } from './message'

export class LikertScale extends Map<string, TextMessage> {
  static readonly agreement_5 = 'default.options.agreement_5'

  static addScaleOption (baseId: string, translations: Translations): void {
    let id = 0
    while (MessageCollection.Global.has(baseId + `.${id}`)) {
      id++
    }
    MessageCollection.Global.setTranslations(baseId + `.${id}`, translations)
  }

  static {
    LikertScale.addScaleOption(LikertScale.agreement_5, [new Translation('en', 'Strongly Agree'), new Translation('de', 'Stimme sehr zu')])
    LikertScale.addScaleOption(LikertScale.agreement_5, [new Translation('en', 'Agree'), new Translation('de', 'Stimme zu')])
    LikertScale.addScaleOption(LikertScale.agreement_5, [new Translation('en', 'Undecided'), new Translation('de', 'Unentschlossen')])
    LikertScale.addScaleOption(LikertScale.agreement_5, [new Translation('en', 'Disagree'), new Translation('de', 'Stimme nicht zu')])
    LikertScale.addScaleOption(LikertScale.agreement_5, [new Translation('en', 'Strongly Disagree'), new Translation('de', 'Stimme überhaupt nicht zu')])
  }
}
