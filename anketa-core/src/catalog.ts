import { Item, ItemType, Group, OpenQuestion, Translation, ScaleQuestion, ScaleValidator, type Renderer, type RenderContext } from './'

export class Catalog extends Item implements Renderer {
  private static _default: Catalog

  constructor (id: string, title: string) {
    super(id, ItemType.Catalog, title)
  }

  public render (ctx: RenderContext, recursive?: boolean): string {
    return ctx.i18nContext.render(this.title)
  }

  public static get default (): Catalog {
    if (Catalog._default !== undefined) {
      return Catalog._default
    }
    Catalog._default = new Catalog('default', 'Default')

    const gPersonal = new Group('personal', [new Translation('EN', 'Personal data'), new Translation('DE', 'persönliche Daten')])
    Catalog._default.addChild(gPersonal)

    const qName = new OpenQuestion('name', [new Translation('EN', 'Name'), new Translation('DE', 'Nachname')])
    gPersonal.addChild(qName)

    const qSurame = new OpenQuestion('surname', [new Translation('EN', 'Surname'), new Translation('DE', 'Vorname')])
    gPersonal.addChild(qSurame)

    const qAge = new ScaleQuestion('age', [new Translation('EN', 'Age'), new Translation('DE', 'Alter')])
    qAge.validator = new ScaleValidator(6, 130)
    gPersonal.addChild(qAge)

    return Catalog._default
  }
}
