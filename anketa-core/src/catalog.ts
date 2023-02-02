import { Item, ItemType, Group, OpenQuestion, Translation, OptionMap, ScaleQuestion, ScaleValidator, type Renderer, type ExecutionContext, type TextMessage, TextValidator, TextValidatorType, OptionsQuestion } from './'

export class Catalog extends Item implements Renderer {
  private static _default: Catalog

  constructor (id: string, title: TextMessage) {
    super(id, ItemType.Catalog, title)
  }

  public render (ctx: ExecutionContext, recursive?: boolean): string {
    return ctx.i18nContext.render(this.title)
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

    const qCountry = new OptionsQuestion('country', [new Translation('en', 'Country'), new Translation('de', 'Land')], OptionMap.country)
    gPersonal.addChild(qCountry)

    const qAge = new ScaleQuestion('age', [new Translation('en', 'Age'), new Translation('de', 'Alter')])
    qAge.validator = new ScaleValidator(6, 130)
    gPersonal.addChild(qAge)

    return Catalog._default
  }
}
