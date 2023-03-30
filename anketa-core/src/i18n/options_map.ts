import { PATH_SEPARATOR } from '../base/hierarchy_item_collection'
import { MessageCollection, type TextMessage } from './'
import { Translation } from './message'

export enum OptionsType {
  // yes/no , radio
  Gender,
}

export class OptionMap extends Map<string, TextMessage> {
  static readonly sex = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender'
  static readonly empty = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'empty'
  static readonly sex_female = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender' + PATH_SEPARATOR + 'female'
  static readonly sex_male = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender' + PATH_SEPARATOR + 'male'
  static readonly sex_diverse = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender' + PATH_SEPARATOR + 'diverse'
  static readonly gender_identity = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity'
  static readonly gender_identity_agender = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'agender'
  static readonly gender_identity_androgyne = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'androgyne'
  static readonly gender_identity_androgynous = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'androgynous'
  static readonly gender_identity_bigender = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'bigender'
  static readonly gender_identity_cis = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'cis'
  static readonly gender_identity_cisgender = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'cisgender'
  static readonly gender_identity_cis_female = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'cis_female'
  static readonly gender_identity_cis_male = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'cis_male'
  static readonly gender_identity_cis_man = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'cis_man'
  static readonly gender_identity_cis_woman = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'cis_woman'
  static readonly gender_identity_cisgender_female = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'cisgender_female'
  static readonly gender_identity_cisgender_male = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'cisgender_male'
  static readonly gender_identity_cisgender_man = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'cisgender_man'
  static readonly gender_identity_cisgender_woman = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'cisgender_woman'
  static readonly gender_identity_female_to_male = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'female_to_male'
  static readonly gender_identity_ftm = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'ftm'
  static readonly gender_identity_gender_fluid = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'gender_fluid'
  static readonly gender_identity_gender_nonconforming = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'gender_nonconforming'
  static readonly gender_identity_gender_questioning = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'gender_questioning'
  static readonly gender_identity_gender_variant = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'gender_variant'
  static readonly gender_identity_genderqueer = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'genderqueer'
  static readonly gender_identity_intersex = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'intersex'
  static readonly gender_identity_male_to_female = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'male_to_female'
  static readonly gender_identity_mtf = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'mtf'
  static readonly gender_identity_neither = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'neither'
  static readonly gender_identity_neutrois = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'neutrois'
  static readonly gender_identity_non_binary = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'non-binary'
  static readonly gender_identity_other = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'other'
  static readonly gender_identity_pangender = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'pangender'
  static readonly gender_identity_trans = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'trans'
  static readonly gender_identity_trans_ = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'trans-'
  static readonly gender_identity_trans_female = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'trans_female'
  static readonly gender_identity_trans__female = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'trans-_female'
  static readonly gender_identity_trans_male = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'trans_male'
  static readonly gender_identity_trans__male = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'trans-_male'
  static readonly gender_identity_trans_man = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'trans_man'
  static readonly gender_identity_trans__man = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'trans-_man'
  static readonly gender_identity_trans_person = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'trans_person'
  static readonly gender_identity_trans__person = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'trans-_person'
  static readonly gender_identity_trans_woman = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'trans_woman'
  static readonly gender_identity_trans__woman = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'trans-_woman'
  static readonly gender_identity_transfeminine = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'transfeminine'
  static readonly gender_identity_transgender = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'transgender'
  static readonly gender_identity_transgender_female = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'transgender_female'
  static readonly gender_identity_transgender_male = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'transgender_male'
  static readonly gender_identity_transgender_man = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'transgender_man'
  static readonly gender_identity_transgender_person = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'transgender_person'
  static readonly gender_identity_transgender_woman = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'transgender_woman'
  static readonly gender_identity_transmasculine = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'transmasculine'
  static readonly gender_identity_transsexual = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'transsexual'
  static readonly gender_identity_transsexual_female = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'transsexual_female'
  static readonly gender_identity_transsexual_male = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'transsexual_male'
  static readonly gender_identity_transsexual_man = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'transsexual_man'
  static readonly gender_identity_transsexual_person = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'transsexual_person'
  static readonly gender_identity_transsexual_woman = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'transsexual_woman'
  static readonly gender_identity_two_spirit = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'gender_identity' + PATH_SEPARATOR + 'two-spirit'

  static readonly country = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'country'

  // https://gist.github.com/zspine/2365808
  // https://deutsch.lingolia.com/de/wortschatz/laender-nationalitaeten
  static readonly nationality = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'nationality'

  static readonly pronoun = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'pronoun'
  static readonly pronoun_she = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'pronoun' + PATH_SEPARATOR + 'she'
  static readonly pronoun_he = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'pronoun' + PATH_SEPARATOR + 'he'
  static readonly pronoun_they = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'pronoun' + PATH_SEPARATOR + 'they'
  static readonly pronoun_name = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'pronoun' + PATH_SEPARATOR + 'name'
  static readonly pronoun_ze = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'pronoun' + PATH_SEPARATOR + 'ze'

  static readonly protection_level = 'default' + PATH_SEPARATOR + 'options' + PATH_SEPARATOR + 'protection_level'

  static readonly auto_languages = ['en', 'de', 'fr', 'es', 'pt']

  static readonly country_codes = ['AD',
    'AE',
    'AF',
    'AG',
    'AI',
    'AL',
    'AM',
    'AN',
    'AO',
    'AQ',
    'AR',
    'AS',
    'AT',
    'AU',
    'AW',
    'AX',
    'AZ',
    'BA',
    'BB',
    'BD',
    'BE',
    'BF',
    'BG',
    'BH',
    'BI',
    'BJ',
    'BM',
    'BN',
    'BO',
    'BR',
    'BS',
    'BT',
    'BV',
    'BW',
    'BY',
    'BZ',
    'CA',
    'CC',
    'CD',
    'CF',
    'CG',
    'CH',
    'CI',
    'CK',
    'CL',
    'CM',
    'CN',
    'CO',
    'CR',
    'CS',
    'CU',
    'CV',
    'CX',
    'CY',
    'CZ',
    'DE',
    'DJ',
    'DK',
    'DM',
    'DO',
    'DZ',
    'EC',
    'EE',
    'EG',
    'EH',
    'ER',
    'ES',
    'ET',
    'FI',
    'FJ',
    'FK',
    'FM',
    'FO',
    'FR',
    'GA',
    'GB',
    'GD',
    'GE',
    'GF',
    'GG',
    'GH',
    'GI',
    'GL',
    'GM',
    'GN',
    'GP',
    'GQ',
    'GR',
    'GS',
    'GT',
    'GU',
    'GW',
    'GY',
    'HK',
    'HM',
    'HN',
    'HR',
    'HT',
    'HU',
    'ID',
    'IE',
    'IL',
    'IM',
    'IN',
    'IO',
    'IQ',
    'IR',
    'IS',
    'IT',
    'JE',
    'JM',
    'JO',
    'JP',
    'KE',
    'KG',
    'KH',
    'KI',
    'KM',
    'KN',
    'KP',
    'KR',
    'KW',
    'KY',
    'KZ',
    'LA',
    'LB',
    'LC',
    'LI',
    'LK',
    'LR',
    'LS',
    'LT',
    'LU',
    'LV',
    'LY',
    'MA',
    'MC',
    'MD',
    'MG',
    'MH',
    'MK',
    'ML',
    'MM',
    'MN',
    'MO',
    'MP',
    'MQ',
    'MR',
    'MS',
    'MT',
    'MU',
    'MV',
    'MW',
    'MX',
    'MY',
    'MZ',
    'NA',
    'NC',
    'NE',
    'NF',
    'NG',
    'NI',
    'NL',
    'NO',
    'NP',
    'NR',
    'NU',
    'NZ',
    'OM',
    'PA',
    'PE',
    'PF',
    'PG',
    'PH',
    'PK',
    'PL',
    'PM',
    'PN',
    'PR',
    'PS',
    'PT',
    'PW',
    'PY',
    'QA',
    'RE',
    'RO',
    'RU',
    'RW',
    'SA',
    'SB',
    'SC',
    'SD',
    'SE',
    'SG',
    'SH',
    'SI',
    'SJ',
    'SK',
    'SL',
    'SM',
    'SN',
    'SO',
    'SR',
    'ST',
    'SV',
    'SY',
    'SZ',
    'TC',
    'TD',
    'TF',
    'TG',
    'TH',
    'TJ',
    'TK',
    'TL',
    'TM',
    'TN',
    'TO',
    'TR',
    'TT',
    'TV',
    'TW',
    'TZ',
    'UA',
    'UG',
    'UM',
    'US',
    'UY',
    'UZ',
    'VA',
    'VC',
    'VE',
    'VG',
    'VI',
    'VN',
    'VU',
    'WF',
    'WS',
    'YE',
    'YT',
    'ZA',
    'ZM',
    'ZW']

  static {
    MessageCollection.Global.setTranslations(OptionMap.empty + PATH_SEPARATOR + 'undefined', [new Translation('en', 'Undefined'), new Translation('de', 'Undefiniert')])

    MessageCollection.Global.setTranslations(OptionMap.sex_female, [new Translation('en', 'Female'), new Translation('de', 'Weiblich')])
    MessageCollection.Global.setTranslations(OptionMap.sex_male, [new Translation('en', 'Male'), new Translation('de', 'Männlich')])
    MessageCollection.Global.setTranslations(OptionMap.sex_diverse, [new Translation('en', 'Diverse'), new Translation('de', 'Divers')])
    OptionMap.country_codes.forEach((code: string) => {
      const t = new Array<Translation>()
      OptionMap.auto_languages.forEach((lang: string) => {
        const localizedNames = new Intl.DisplayNames([lang], { type: 'region' })
        const localizedName = localizedNames.of(code)
        if (localizedName !== undefined) {
          t.push(new Translation(lang, localizedName))
        }
      })
      if (t.length > 0) {
        MessageCollection.Global.setTranslations(OptionMap.country + PATH_SEPARATOR + code, t)
      }
    })

    MessageCollection.Global.setTranslations(OptionMap.sex_diverse, [new Translation('en', 'Diverse'), new Translation('de', 'Divers')])

    MessageCollection.Global.setTranslations(OptionMap.gender_identity_agender, [new Translation('en', 'Agender'), new Translation('de', 'weder noch')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_androgyne, [new Translation('en', 'Androgyne'), new Translation('de', 'androgyn')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_androgynous, [new Translation('en', 'Androgynous'), new Translation('de', 'androgyner Mensch')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_bigender, [new Translation('en', 'Bigender'), new Translation('de', 'Bigender')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_cis, [new Translation('en', 'Cis'), new Translation('de', 'Cis')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_cisgender, [new Translation('en', 'Cisgender'), new Translation('de', 'Cisgender')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_cis_female, [new Translation('en', 'Cis Female'), new Translation('de', 'Cis Frau')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_cis_male, [new Translation('en', 'Cis Male'), new Translation('de', 'Cis Mann')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_cis_man, [new Translation('en', 'Cis Man'), new Translation('de', 'Cis Mensch')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_cis_woman, [new Translation('en', 'Cis Woman'), new Translation('de', 'Cis Woman')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_cisgender_female, [new Translation('en', 'Cisgender Female'), new Translation('de', 'Cisgender Frau')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_cisgender_male, [new Translation('en', 'Cisgender Male'), new Translation('de', 'Cisgender Mann')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_cisgender_man, [new Translation('en', 'Cisgender Man'), new Translation('de', 'Cisgender Mensch')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_cisgender_woman, [new Translation('en', 'Cisgender Woman'), new Translation('de', 'Cisgender Frau')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_female_to_male, [new Translation('en', 'Female to Male'), new Translation('de', 'Frau zu Mann')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_ftm, [new Translation('en', 'Ftm'), new Translation('de', 'FzM')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_gender_fluid, [new Translation('en', 'Gender Fluid'), new Translation('de', 'Gender Fluid')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_gender_nonconforming, [new Translation('en', 'Gender Nonconforming'), new Translation('de', 'Gender Nonconforming')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_gender_questioning, [new Translation('en', 'Gender Questioning'), new Translation('de', 'Gender Questioning')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_gender_variant, [new Translation('en', 'Gender Variant'), new Translation('de', 'Gender Variant')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_genderqueer, [new Translation('en', 'Genderqueer'), new Translation('de', 'Genderqueer')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_intersex, [new Translation('en', 'Intersex'), new Translation('de', 'Intersex')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_male_to_female, [new Translation('en', 'Male to Female'), new Translation('de', 'Mann zu Frau')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_mtf, [new Translation('en', 'Mtf'), new Translation('de', 'MzF')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_neither, [new Translation('en', 'Neither'), new Translation('de', 'Neither')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_neutrois, [new Translation('en', 'Neutrois'), new Translation('de', 'Neutrois')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_non_binary, [new Translation('en', 'Non-binary'), new Translation('de', 'Non-binary')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_other, [new Translation('en', 'Other'), new Translation('de', 'Andere')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_pangender, [new Translation('en', 'Pangender'), new Translation('de', 'Pangender')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_trans, [new Translation('en', 'Trans'), new Translation('de', 'Trans')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_trans_, [new Translation('en', 'Trans*'), new Translation('de', 'Trans*')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_trans_female, [new Translation('en', 'Trans Female'), new Translation('de', 'Trans Female')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_trans__female, [new Translation('en', 'Trans* Female'), new Translation('de', 'Trans* Female')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_trans_male, [new Translation('en', 'Trans Male'), new Translation('de', 'Trans Male')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_trans__male, [new Translation('en', 'Trans* Male'), new Translation('de', 'Trans* Male')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_trans_man, [new Translation('en', 'Trans Man'), new Translation('de', 'Trans Mensch')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_trans__man, [new Translation('en', 'Trans* Man'), new Translation('de', 'Trans* Mensch')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_trans_person, [new Translation('en', 'Trans Person'), new Translation('de', 'Trans Person')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_trans__person, [new Translation('en', 'Trans* Person'), new Translation('de', 'Trans* Person')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_trans_woman, [new Translation('en', 'Trans Woman'), new Translation('de', 'Trans Frau')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_trans__woman, [new Translation('en', 'Trans* Woman'), new Translation('de', 'Trans* Frau')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_transfeminine, [new Translation('en', 'Transfeminine'), new Translation('de', 'Transfeminine')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_transgender, [new Translation('en', 'Transgender'), new Translation('de', 'Transgender')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_transgender_female, [new Translation('en', 'Transgender Female'), new Translation('de', 'Transgender Frau')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_transgender_male, [new Translation('en', 'Transgender Male'), new Translation('de', 'Transgender Mann')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_transgender_man, [new Translation('en', 'Transgender Man'), new Translation('de', 'Transgender Mensch')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_transgender_person, [new Translation('en', 'Transgender Person'), new Translation('de', 'Transgender Person')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_transgender_woman, [new Translation('en', 'Transgender Woman'), new Translation('de', 'Transgender Frau')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_transmasculine, [new Translation('en', 'Transmasculine'), new Translation('de', 'Transmasculine')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_transsexual, [new Translation('en', 'Transsexual'), new Translation('de', 'Transsexual')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_transsexual_female, [new Translation('en', 'Transsexual Female'), new Translation('de', 'Transsexual Frau')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_transsexual_male, [new Translation('en', 'Transsexual Male'), new Translation('de', 'Transsexual Mann')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_transsexual_man, [new Translation('en', 'Transsexual Man'), new Translation('de', 'Transsexual Mensch')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_transsexual_person, [new Translation('en', 'Transsexual Person'), new Translation('de', 'Transsexual Person')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_transsexual_woman, [new Translation('en', 'Transsexual Woman'), new Translation('de', 'Transsexual Woman')])
    MessageCollection.Global.setTranslations(OptionMap.gender_identity_two_spirit, [new Translation('en', 'Two-Spirit'), new Translation('de', 'Two-Spirit')])

    MessageCollection.Global.setTranslations(OptionMap.pronoun_she, [new Translation('en', 'She/Her'), new Translation('de', 'Sie/Ihr')])
    MessageCollection.Global.setTranslations(OptionMap.pronoun_he, [new Translation('en', 'He/His'), new Translation('de', 'Er/Sein')])
    MessageCollection.Global.setTranslations(OptionMap.pronoun_they, [new Translation('en', 'They/Them'), new Translation('de', 'They/Them')])
    MessageCollection.Global.setTranslations(OptionMap.pronoun_name, [new Translation('en', 'Name'), new Translation('de', 'Vorname')])
    MessageCollection.Global.setTranslations(OptionMap.pronoun_ze, [new Translation('en', 'Ze/Zee'), new Translation('de', 'Ze/Zee')])
  }
}
