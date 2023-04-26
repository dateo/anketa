import React, { type ReactNode, createContext, useState, useEffect } from 'react'
import { EuiContext } from '@elastic/eui'
import { Item, ExecutionContext, I18nContext, Catalog, ItemType, type Hierarchical, Question, type Section, type Row, type Matrix, type Group, type Text } from 'anketa-core'
import { GroupCard } from '../group_card'
import { RowCard } from '../row_card'
import { QuestionCard } from '../question_card'
import { MatrixCard } from '../matrix_card'
import { SectionCard } from '../section_card'
import { TextCard } from '../text_card'

export const EvaluationContext = createContext({
  evaluationId: 0,
  nextEvaluationId: (): any => {},
  focusItem: '',
  setFocus: (itemPath: string): any => {}
})

export interface AnketaContextProviderProps {
  catalog: Catalog
  locale: string
  children: ReactNode
}

export class AnketaEuiContext extends ExecutionContext {
  i18n: any

  constructor (catalog: Catalog, locale: string) {
    super(catalog.loadFacts(localStorage.getItem('anketa-' + catalog.id + '-facts')), new I18nContext(locale))
    this.locale = locale
    this.reevaluate()
    console.log('UPDATE CATALOG', catalog.id)
  }

  public reevaluate (): void {
    super.evaluate()
  }

  public saveToBrowser (): void {
    const f = this.catalog.saveFacts(this.catalog)
    localStorage.setItem('anketa-' + this.catalog.id + '-facts', JSON.stringify(f))
  }

  public loadFromBrowser (): void {
    const storedJSON = localStorage.getItem('anketa-' + this.catalog.id + '-facts')
    if (storedJSON) {
      const stored = JSON.parse(storedJSON)
      this.catalog.loadFacts(stored)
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

  public childrenForItem (item: Item, rootPath?: string): JSX.Element[] {
    const result = new Array<JSX.Element>()
    item.children.forEach((child: Hierarchical) => {
      if (child instanceof Item) {
        if (child.type === ItemType.Row) {
          result.push(<RowCard key={child.path} row={child as Row}></RowCard>)
        }
        if (child.type === ItemType.Matrix) {
          result.push(<MatrixCard key={child.path} matrix={child as Matrix} stripes={true}></MatrixCard>)
        }
        if (child.type === ItemType.Group) {
          result.push(<GroupCard key={child.path} group={child as Group}></GroupCard>)
        }
        if (child.type === ItemType.Text) {
          result.push(<TextCard key={child.path} text={child as Text}></TextCard>)
        }
        if (child.type === ItemType.Section) {
          const inPath = !rootPath || child.inPath(rootPath ?? 'x')
          if (rootPath && (rootPath !== '') && (!inPath)) {
            return
          }
          result.push(<SectionCard key={child.path} section={child as Section}></SectionCard>)
        }
        if (child instanceof Question) {
          if (child.type === ItemType.Question) {
            result.push(<QuestionCard key={child.path} question={child}></QuestionCard>)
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
  const setFocus = (itemPath: string): any => {
    setFocusItem((prevPath: any): any => {
      console.log('Focus', itemPath)
      return {
        focusItem: itemPath,
        setFocus
      }
    })
  }

  const [ctx, setCtx] = useState<AnketaEuiContext | undefined>()
  const [evaluationId, setEvaluationId] = useState({ evaluationId: 0, nextEvaluationId })
  const [focusItem, setFocusItem] = useState({ focusItem: ctx ? ctx.catalog.path : 'bsi2023/index', setFocus })

  useEffect(() => {
    console.log(catalog?.id, ctx?.catalog?.id)
    if (!ctx) {
      setCtx(new AnketaEuiContext(catalog, locale))
    } else {
      if (locale.toLowerCase() !== ctx.i18nContext.locale.baseName.toLowerCase()) {
        const newCtx = new AnketaEuiContext(catalog, locale)
        newCtx.catalog = ctx.catalog
        setCtx(newCtx)
      } else if (catalog.id !== ctx.catalog.id) {
        setCtx(new AnketaEuiContext(catalog, locale))
      }
    }
  }, [ctx, catalog, locale])

  useEffect(() => {
    ctx?.loadFromBrowser()
  }, [ctx, catalog])

  if (!ctx) {
    return (<div/>)
  }
  return (
      <EvaluationContext.Provider value={
        {
          evaluationId: evaluationId.evaluationId,
          nextEvaluationId: evaluationId.nextEvaluationId,
          focusItem: focusItem.focusItem,
          setFocus: focusItem.setFocus
        }}>
        <AnketaContext.Provider value={ctx}>
          <EuiContext i18n={ctx.i18n}>
            {children}
          </EuiContext>
        </AnketaContext.Provider>
      </EvaluationContext.Provider>
  )
}
