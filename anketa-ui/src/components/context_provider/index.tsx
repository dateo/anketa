import React, { type ReactNode, useState, createContext } from 'react'
import { EuiContext } from '@elastic/eui'
import { ExecutionContext, I18nContext, Catalog, ItemType, type Hierarchical, Question } from 'anketa-core'
import { Item } from 'anketa-core'
import { GroupCard } from '../group_card'
import { QuestionCard } from '../question_card'

export interface AnketaContextProviderProps {
  catalog: Catalog
  locale: string
  children: ReactNode
}

export interface AnketaEvaluationProviderProps {
  evaluationId: number
  children: ReactNode
}

export class EvaluationEuiContext {
  evaluationId: number
  constructor (evaluationId: number) {
    this.evaluationId = evaluationId
  }

  updateId (n: number): void {
    this.evaluationId = n
  }
}

type updateIdFunction = (id: number) => void

export class AnketaEuiContext extends ExecutionContext {
  i18n: any
  updater: updateIdFunction

  constructor (catalog: Catalog, locale: string, updateIdFunction: updateIdFunction) {
    super(catalog, new I18nContext(locale))
    this.updater = updateIdFunction
    this.locale = locale
  }

  public reevaluate (): void {
    super.evaluate()
    if (this.updater) {
      console.log('UPDATER', this.evaluationId)
      this.updater(this.evaluationId)
    }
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

const theEvaluationContext = new EvaluationEuiContext(0)
export const AnketaContext = createContext<AnketaEuiContext>(new AnketaEuiContext(Catalog.default, 'en', theEvaluationContext.updateId))
export const EvaluationContext = createContext<EvaluationEuiContext>(theEvaluationContext)

export const EvaluationContextProvider = ({ children }: AnketaEvaluationProviderProps): JSX.Element => {
  return (
    <div>
      {children}
    </div>
  )
}

export const AnketaContextProvider = ({ catalog, locale, children }: AnketaContextProviderProps): JSX.Element => {
  const [ctx] = useState(new AnketaEuiContext(catalog, locale, theEvaluationContext.updateId))

  ctx.i18nContext.locale = new Intl.Locale(locale)
  return (
        <EuiContext i18n={ctx.i18n}>
            <AnketaContext.Provider value={ctx}>
              <EvaluationContext.Provider value={theEvaluationContext}>
                {children}
              </EvaluationContext.Provider>
            </AnketaContext.Provider>
        </EuiContext>
  )
}
