import { MessageCollection, type TextMessage } from '.'
import { PATH_SEPARATOR } from '../base/hierarchy_item_collection'
import { Translation, type Translations } from './message'

export class LikertScale extends Map<string, TextMessage> {
  static readonly agreement_5 = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'agreement_5'

  static readonly protection_level_4 = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'protection_level_4'

  static addScaleOption (baseId: string, translations: Translations): void {
    let id = 0
    while (MessageCollection.Global.has(baseId + PATH_SEPARATOR + `${id}`)) {
      id++
    }
    MessageCollection.Global.setTranslations(baseId + PATH_SEPARATOR + `${id}`, translations)
  }

  static {
    LikertScale.addScaleOption(LikertScale.agreement_5, [new Translation('en', 'Strongly Agree'), new Translation('de', 'Stimme sehr zu')])
    LikertScale.addScaleOption(LikertScale.agreement_5, [new Translation('en', 'Agree'), new Translation('de', 'Stimme zu')])
    LikertScale.addScaleOption(LikertScale.agreement_5, [new Translation('en', 'Undecided'), new Translation('de', 'Unentschlossen')])
    LikertScale.addScaleOption(LikertScale.agreement_5, [new Translation('en', 'Disagree'), new Translation('de', 'Stimme nicht zu')])
    LikertScale.addScaleOption(LikertScale.agreement_5, [new Translation('en', 'Strongly Disagree'), new Translation('de', 'Stimme überhaupt nicht zu')])

    LikertScale.addScaleOption(LikertScale.protection_level_4, [new Translation('en', 'N' + PATH_SEPARATOR + 'A'), new Translation('de', 'N' + PATH_SEPARATOR + 'A')])
    LikertScale.addScaleOption(LikertScale.protection_level_4, [new Translation('en', 'Basic'), new Translation('de', 'Basis')])
    LikertScale.addScaleOption(LikertScale.protection_level_4, [new Translation('en', 'Standard'), new Translation('de', 'Standard')])
    LikertScale.addScaleOption(LikertScale.protection_level_4, [new Translation('en', 'Elevated'), new Translation('de', 'Erhöht')])
  }
}
