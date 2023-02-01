import React, { type ReactNode, useState, createContext } from 'react'
import { EuiContext } from '@elastic/eui'
import { RenderContext, I18nContext, Catalog, ValidationContext, ItemType, type Hierarchical, Question } from 'anketa-core'
import { Item } from 'anketa-core'
import { GroupCard } from '../group_card'
import { QuestionCard } from '../question_card'

export interface AnketaContextProviderProps {
  catalog: Catalog
  locale: string
  children: ReactNode
}

export class AnketaEuiContext extends RenderContext {
  i18n: any
  constructor (catalog: Catalog, locale: string) {
    super(catalog, new I18nContext(locale), new ValidationContext())
    this.locale = locale
  }

  public get locale (): string {
    return this.i18nContext.locale.baseName
  }

  public set locale (val: string) {
    this.i18nContext.locale = new Intl.Locale(val)
    this.i18n = {
      // mapping: language_mappings[language as keyof LanguageMapping],
      formatNumber: (value: number) => this.i18nContext.formatNumber(value)
    }
  }

  public componentForItem (item: Item): JSX.Element {
    return (
            <div>
                Unhandled item type: <pre>{JSON.stringify(item.save, null, 2)}</pre>
            </div>
    )
  }

  public childrenForItem (item: Item): JSX.Element[] {
    const result = new Array<JSX.Element>()
    item.children.forEach((child: Hierarchical) => {
      if (child instanceof Item) {
        if (child.type === ItemType.Group) {
          result.push(<GroupCard key={child.path} group={child}></GroupCard>)
        }
        if (child instanceof Question) {
          if (child.type === ItemType.Question) {
            result.push(<QuestionCard language={this.i18nContext.language} key={child.path} question={child}></QuestionCard>)
          }
        }
      }
    })
    return result
  }
}

export const AnketaContext = createContext<AnketaEuiContext>(new AnketaEuiContext(Catalog.default, 'en'))

export const AnketaContextProvider = ({ catalog, locale, children }: AnketaContextProviderProps): JSX.Element => {
  const [ctx] = useState(new AnketaEuiContext(catalog, locale))
  ctx.i18nContext.locale = new Intl.Locale(locale)
  console.log(ctx.i18nContext.locale, ctx.i18nContext.language)
  return (
        <EuiContext i18n={ctx.i18n}>
            <AnketaContext.Provider value={ctx}>
                {children}
            </AnketaContext.Provider>
        </EuiContext>
  )
}
