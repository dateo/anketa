import { Item, ItemType, Group, SuggestionsQuestion, OpenQuestion, Translation, OptionMap, ScaleValidator, type TextMessage, TextValidator, TextValidatorType, OptionsQuestion, NumericQuestion, DateQuestion, Row } from './'
import { FactEvaluator, PropertyEvaluator } from './base/evaluator'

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
    qName.description = [new Translation('en', 'Your last name'), new Translation('de', 'Ihr Nachname')]
    qName.help = [new Translation('en', 'Please provide your last name'), new Translation('de', 'Bitte ihren Nachnamen eingeben')]
    rName.addChild(qName)

    const qSurame = new OpenQuestion('surname', [new Translation('en', 'Surname'), new Translation('de', 'Vorname')])
    qSurame.validator = new TextValidator(TextValidatorType.Name)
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
    qAge.factEvaluator = (new FactEvaluator('now.getFullYear() - personal.birthday.value.getFullYear()', qAge.fact))
    gPersonal.addChild(qAge)



    const qTest = new NumericQuestion('birthyear', [new Translation('en', 'Year of Birth'), new Translation('de', 'Geburtsjahr')])
    qTest.validator = new ScaleValidator(1900, new Date().getFullYear())
    gPersonal.addChild(qTest)

    return Catalog._default
  }

  public clone (): Catalog {
    const ser = this.save()
    const result = new Catalog(this.id, this.title)
    return result.read(ser)
  }
}
