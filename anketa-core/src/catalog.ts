import { Translation } from './i18n/message'
import { FactEvaluator, PropertyEvaluator } from './base/evaluator'
import { Item } from './item'
import { ItemType, TextValidatorType } from './types'
import { type TextMessage } from './i18n/text_message'
import { Group, Matrix, Row } from './group'
import { OpenQuestion } from './open_question'
import { ScaleValidator } from './validation/scale_validator'
import { TextValidator } from './validation/text_validator'
import { OptionsQuestion } from './options_question'
import { SuggestionsQuestion } from './suggestions_question'
import { ComplexQuestion } from './complex_question'
import { DateQuestion } from './date_question'
import { LikertQuestion } from './likert_question'
import { NumericQuestion } from './numeric_question'
import { OptionMap } from './i18n/options_map'
import { LikertScale } from './i18n/likert_scale'
import { itemFromAny } from './item_factory'

export class Catalog extends Item {
  private static _default: Catalog

  constructor (id: string, title: TextMessage) {
    super(id, ItemType.Catalog, title)
  }

  public static get default (): Catalog {
    if (Catalog._default !== undefined) {
      return Catalog._default
    }
    Catalog._default = new Catalog('default', [new Translation('en', 'Default Catalog'), new Translation('de', 'Default Katalog')])

    const gPersonal = new Group('personal', [new Translation('en', 'Personal data'), new Translation('de', 'Persönliche Daten')])
    gPersonal.help = [new Translation('en', 'Basic data about you.'), new Translation('de', 'Persönliche Daten')]
    // gPersonal.description = [new Translation('en', 'Demographic data'), new Translation('de', 'Demographische Daten')]
    Catalog._default.addChild(gPersonal)

    const rName = new Row('name', [new Translation('en', 'Name'), new Translation('de', 'Name')])
    gPersonal.addChild(rName)

    const qName = new OpenQuestion('name', [new Translation('en', 'Name'), new Translation('de', 'Nachname')])
    qName.validator = new TextValidator(TextValidatorType.Name)
    qName.placeholder = [new Translation('en', 'last name'), new Translation('de', 'Nachname')]
    qName.description = [new Translation('en', 'Your last name'), new Translation('de', 'Ihr Nachname')]
    qName.help = [new Translation('en', 'Please provide your last name'), new Translation('de', 'Bitte ihren Nachnamen eingeben')]
    rName.addChild(qName)

    const qSurame = new OpenQuestion('surname', [new Translation('en', 'Surname'), new Translation('de', 'Vorname')])
    qSurame.validator = new TextValidator(TextValidatorType.Name)
    qSurame.placeholder = [new Translation('en', 'surname'), new Translation('de', 'Vorname')]
    qSurame.description = [new Translation('en', 'Your surname'), new Translation('de', 'Ihr Vorname')]
    qSurame.help = [new Translation('en', 'Please provide your surname'), new Translation('de', 'Bitte ihren Vornamen eingeben')]
    rName.addChild(qSurame)

    const rGender = new Row('gender', [new Translation('en', 'Gender'), new Translation('de', 'Gender')])
    gPersonal.addChild(rGender)

    const qSex = new OptionsQuestion('sex', [new Translation('en', 'Gender'), new Translation('de', 'Geschlecht')], OptionMap.sex)
    rGender.addChild(qSex)

    const qGenderLong = new SuggestionsQuestion('gender_long', [new Translation('en', 'Identity'), new Translation('de', 'Identität')], OptionMap.gender_identity)
    // qPronoun.setFactValue(new Evaluator<boolean>('personal.gender.value === "diverse"'))
    qGenderLong.visibleEvaluator = new PropertyEvaluator<boolean>('personal.gender.sex.value === "diverse"', qGenderLong, 'visible')
    rGender.addChild(qGenderLong)

    const qPronoun = new SuggestionsQuestion('pronoun', [new Translation('en', 'Pronoun'), new Translation('de', 'Pronomen')], OptionMap.pronoun)
    // qPronoun.setFactValue(new Evaluator<boolean>('personal.gender.value === "diverse"'))
    qPronoun.visibleEvaluator = new PropertyEvaluator<boolean>('personal.gender.sex.value === "diverse"', qPronoun, 'visible')
    rGender.addChild(qPronoun)

    const qCountry = new OptionsQuestion('country', [new Translation('en', 'Country of birth'), new Translation('de', 'Geburtsland')], OptionMap.country)
    gPersonal.addChild(qCountry)

    const qBirthday = new DateQuestion('birthday', [new Translation('en', 'Birthday'), new Translation('de', 'Geburtsdatum')])
    gPersonal.addChild(qBirthday)

    const qAge = new NumericQuestion('age', [new Translation('en', 'Age'), new Translation('de', 'Alter')])
    qAge.validator = new ScaleValidator(6, 130)
    qAge.readonly = true
    qAge.visibleEvaluator = new PropertyEvaluator<boolean>('personal.birthday.value !== undefined', qAge, 'visible')
    qAge.factEvaluator = (new FactEvaluator<number>('now.getFullYear() - personal.birthday.value.getFullYear()', qAge.fact))
    gPersonal.addChild(qAge)

    const gSatisfaction = new Matrix('satisfaction', [new Translation('en', 'Satisfaction'), new Translation('de', 'Zufriedenheit')])
    gSatisfaction.help = [new Translation('en', 'Your satisfaction with the service.'), new Translation('de', 'Zufriedenheit mit der Dienstleistung')]
    Catalog._default.addChild(gSatisfaction)
    const qAllCool = new LikertQuestion('all_cool', [new Translation('en', 'Anketa is cool'), new Translation('de', 'Anketa ist töfte')], LikertScale.agreement_5)
    gSatisfaction.addChild(qAllCool)

    const qLikeAnswer = new LikertQuestion('like_ansers', [new Translation('en', 'I like answering questions'), new Translation('de', 'Ich beantworte gerne Fragen')], LikertScale.agreement_5)
    gSatisfaction.addChild(qLikeAnswer)


    const gTyped = new Group('typed', [new Translation('en', 'Typed Data'), new Translation('de', 'Typisierte Daten')])
    Catalog._default.addChild(gTyped)
    const qUri = new OpenQuestion('uri', [new Translation('en', 'URI'), new Translation('de', 'URI')])
    qUri.validator = new TextValidator(TextValidatorType.Uri)
    qUri.placeholder = [new Translation('en', 'URI'), new Translation('de', 'URI')]
    qUri.description = [new Translation('en', 'URI'), new Translation('de', 'URI')]
    qUri.help = [new Translation('en', 'Please provide a valid URI'), new Translation('de', 'Bitte eine URI angeben')]
    gTyped.addChild(qUri)
    const qWebUrl = new OpenQuestion('webUrl', [new Translation('en', 'Web URL'), new Translation('de', 'Web URL')])
    qWebUrl.validator = new TextValidator(TextValidatorType.WebUrl)
    qWebUrl.placeholder = [new Translation('en', 'URL'), new Translation('de', 'URL')]
    qWebUrl.description = [new Translation('en', 'Web URL'), new Translation('de', 'Web URL')]
    qWebUrl.help = [new Translation('en', 'Link to a web resource'), new Translation('de', 'Link auf eine Resource im Web')]
    gTyped.addChild(qWebUrl)
    const qDescription = new OpenQuestion('description', [new Translation('en', 'description'), new Translation('de', 'Beschreibung')])
    qDescription.validator = new TextValidator(TextValidatorType.Generic)
    qDescription.placeholder = [new Translation('en', 'description'), new Translation('de', 'Beschreibung')]
    qDescription.description = [new Translation('en', 'description'), new Translation('de', 'Beschreibung')]
    gTyped.addChild(qDescription)

    const gComplex = new Group('complex', [new Translation('en', 'Complex Data'), new Translation('de', 'Komplexe Daten')])
    // gPersonal.description = [new Translation('en', 'Demographic data'), new Translation('de', 'Demographische Daten')]
    Catalog._default.addChild(gComplex)

    const qLink = new ComplexQuestion('more_info', [new Translation('en', 'extenal link'), new Translation('de', 'Externer Link')], 'Link')
    gComplex.addChild(qLink)
    const qUser = new ComplexQuestion('user', [new Translation('en', 'user'), new Translation('de', 'Benutzer')], 'User')
    gComplex.addChild(qUser)

    return Catalog._default
  }

  public cloneItem (path: string): Item {
    const item = this.item(path)
    if (!item) {
      throw new Error('Item "' + path + '" not found')
    }
    const ser = item.save()
    return itemFromAny(ser)
  }

  public clone (): Catalog {
    const ser = this.save()
    const result = new Catalog(this.id, this.title)
    return result.read(ser)
  }
}
