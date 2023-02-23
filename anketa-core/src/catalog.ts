import { Item, ItemType, Group, SuggestionsQuestion, OpenQuestion, Translation, OptionMap, ScaleQuestion, ScaleValidator, type TextMessage, TextValidator, TextValidatorType, OptionsQuestion, NumericQuestion, DateQuestion } from './'
import { PropertyEvaluator } from './base/evaluator'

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
    gPersonal.description = [new Translation('en', 'Demografic data'), new Translation('de', 'Demographische Daten')]
    Catalog._default.addChild(gPersonal)

    const qName = new OpenQuestion('name', [new Translation('en', 'Name'), new Translation('de', 'Nachname')])
    qName.validator = new TextValidator(TextValidatorType.Name)
    qName.description = [new Translation('en', 'Your last name'), new Translation('de', 'Ihr Nachname')]
    qName.help = [new Translation('en', 'Please provide your last name'), new Translation('de', 'Bitte ihren Nachnamen eingeben')]
    gPersonal.addChild(qName)

    const qSurame = new OpenQuestion('surname', [new Translation('en', 'Surname'), new Translation('de', 'Vorname')])
    qSurame.validator = new TextValidator(TextValidatorType.Name)
    qSurame.description = [new Translation('en', 'Your surname'), new Translation('de', 'Ihr Vorname')]
    qSurame.help = [new Translation('en', 'Please provide your surname'), new Translation('de', 'Bitte ihren Vornamen eingeben')]
    gPersonal.addChild(qSurame)

    const qGender = new OptionsQuestion('gender', [new Translation('en', 'Gender'), new Translation('de', 'Geschlecht')], OptionMap.gender)
    gPersonal.addChild(qGender)

    const qGenderLong = new SuggestionsQuestion('gender_long', [new Translation('en', 'Identity'), new Translation('de', 'Identität')], OptionMap.gender_identity)
    // qPronoun.setFactValue(new Evaluator<boolean>('personal.gender.value === "diverse"'))
    qGenderLong.visibleEvaluator = new PropertyEvaluator<boolean>('@personal.gender.value === "diverse"', qGenderLong, 'visible')
    gPersonal.addChild(qGenderLong)

    const qPronoun = new SuggestionsQuestion('pronoun', [new Translation('en', 'Pronoun'), new Translation('de', 'Pronomen')], OptionMap.pronoun)
    // qPronoun.setFactValue(new Evaluator<boolean>('personal.gender.value === "diverse"'))
    qPronoun.visibleEvaluator = new PropertyEvaluator<boolean>('@personal.gender.value === "diverse"', qPronoun, 'visible')
    gPersonal.addChild(qPronoun)

    const qCountry = new OptionsQuestion('country', [new Translation('en', 'Country of birth'), new Translation('de', 'Geburtsland')], OptionMap.country)
    gPersonal.addChild(qCountry)

    const qBirthdate = new DateQuestion('birthdate', [new Translation('en', 'Birthday'), new Translation('de', 'Geburtsdatum')])
    gPersonal.addChild(qBirthdate)

    const qAge = new ScaleQuestion('age', [new Translation('en', 'Age'), new Translation('de', 'Alter')])
    qAge.validator = new ScaleValidator(6, 130)
    gPersonal.addChild(qAge)

    const qTest = new NumericQuestion('age', [new Translation('en', 'Year of Birth'), new Translation('de', 'Geburtsjahr')])
    //  qTest.setFactValue(new Evaluator('(2023 - @personal.year.value) * @personal.year.value'))
    gPersonal.addChild(qTest)

    return Catalog._default
  }
}
