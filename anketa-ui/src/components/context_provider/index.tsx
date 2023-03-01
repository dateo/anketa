import React, { type ReactNode, createContext, useState, useEffect } from 'react'
import { EuiContext, EuiForm } from '@elastic/eui'
import { ExecutionContext, I18nContext, Catalog, ItemType, type Hierarchical, Question } from 'anketa-core'
import { Item } from 'anketa-core'
import { GroupCard } from '../group_card'
import { RowCard } from '../row_card'
import { QuestionCard } from '../question_card'

/**
export type EvaluationContextProps = {
  evaluationId: 0,
  nextEvaluationId: (): any => {}
}
 */
export const EvaluationContext = createContext({
  evaluationId: 0,
  nextEvaluationId: (): any => {}
})

export interface AnketaContextProviderProps {
  catalog: Catalog
  locale: string
  children: ReactNode
}

export class AnketaEuiContext extends ExecutionContext {
  i18n: any

  constructor (catalog: Catalog, locale: string) {
    super(catalog, new I18nContext(locale))
    this.locale = locale
  }

  public reevaluate (): void {
    super.evaluate()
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
        if (child.type === ItemType.Row) {
          result.push(<RowCard key={child.path} row={child}></RowCard>)
        }
        if (child.type === ItemType.Group) {
          result.push(<GroupCard key={child.path} group={child}></GroupCard>)
        }
        if (child instanceof Question) {
          if (child.type === ItemType.Question) {
            result.push(<QuestionCard key={child.path} question={child} language={this.i18nContext.locale.language}></QuestionCard>)
          }
        }
      }
    })
    return result
  }
}

export const AnketaContext = createContext<AnketaEuiContext>(new AnketaEuiContext(Catalog.default, 'en'))

export const AnketaContextProvider = ({ catalog, locale, children }: AnketaContextProviderProps): JSX.Element => {
  const nextEvaluationId = (): any => {
    setEvaluationId((prevEvaluation: any): any => ({
      evaluationId: (prevEvaluation.evaluationId as number) + 1,
      nextEvaluationId
    }))
  }

  const [ctx, setCtx] = useState<AnketaEuiContext | undefined>()
  const [evaluationId, setEvaluationId] = useState({ evaluationId: 0, nextEvaluationId })

  useEffect(() => {
    if (!ctx) {
      setCtx(new AnketaEuiContext(catalog, locale))
    } else {
      ctx.i18nContext.locale = new Intl.Locale(locale)
    }
  }, [ctx, catalog, locale])

  if (!ctx) {
    return (<div/>)
  }
  return (
        <EuiContext i18n={ctx.i18n}>
          <EvaluationContext.Provider value={evaluationId}>
            <AnketaContext.Provider value={ctx}>
            <EuiForm component="form">
              {children}
            </EuiForm>
            </AnketaContext.Provider>
          </EvaluationContext.Provider>
        </EuiContext>
  )
}
