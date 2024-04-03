import { type Item } from '../base'
import { ComplexType } from '../base/complex'
import { Form } from '../complex/form'
import { OptionMap, Translation } from '../i18n'
import { NumericQuestion } from '../numeric_question'
import { OpenQuestion } from '../open_question'
import { OptionsQuestion } from '../options_question'

export class Location extends ComplexType {
  locationid!: string
  firstname?: string
  surname?: string

  constructor (init?: any) {
    super('Location', init)
  }

  static getForm (): Item {
    const c = new Form('User', [new Translation('en', 'Location'), new Translation('de', 'Standort')])

    const locationCompanyName = new OpenQuestion('name', [new Translation('en', 'Company Name'), new Translation('de', 'Firmenname')])
    c.addChild(locationCompanyName)

    const locationStreet = new OpenQuestion('street', [new Translation('en', 'Street name'), new Translation('de', 'Straßennamen')])
    c.addChild(locationStreet)

    const locationZip = new OpenQuestion('zip', [new Translation('en', 'ZIP and City'), new Translation('de', 'PLZ und Stadt')])
    c.addChild(locationZip)

    const location = new OptionsQuestion('country', [new Translation('en', 'Country'), new Translation('de', 'Land')], OptionMap.country)
    c.addChild(location)

    const employeesLocation = new NumericQuestion('employees_location', [new Translation('en', 'Employees'), new Translation('de', 'Mitarbeiter')])
    c.addChild(employeesLocation)

    return c
  }
}
