import React, { type ReactNode, createContext, useState, useEffect } from 'react';
import {
  type Action,
  ItemObject,
  type Item,
  ExecutionContext,
  I18nContext,
  ItemType,
  type Hierarchical,
  type Section,
  type Row,
  type Matrix,
  type Group,
  type Text,
  DefaultCatalog,
  isQuestion,
} from '@dateo/anketa-core';
import { GroupCard } from '../group_card';
import { RowCard } from '../row_card';
import { QuestionCard } from '../question_card';
import { MatrixCard } from '../matrix_card';
import { SectionCard } from '../section_card';
import { TextCard } from '../text_card';
import { ActionButton } from '../action_button';
import { EuiContext } from '@opensearch-project/oui';

export const EvaluationContext = createContext({
  evaluationId: 0,
  nextEvaluationId: (): any => {},
  focusItem: '',
  setFocus: (itemPath: string): any => {},
});

export interface AnketaContextProviderProps {
  catalog: Item | undefined;
  locale: string;
  children: ReactNode;
}

export type ActionObserver = (action: Action) => void;
// export type FactObserver = (fact: Fact) => void

export class AnketaEuiContext extends ExecutionContext {
  i18n: any;
  private actionObservers: ActionObserver[] = [];

  constructor(catalog?: Item, locale?: string) {
    super(
      catalog
        ? catalog.factsFromObject(localStorage.getItem('anketa-' + catalog.id + '-facts'))
        : catalog,
      new I18nContext(locale)
    );
    this.locale = locale ?? I18nContext.Global.locale.baseName;
    this.reevaluate();
  }

  public attachActions(observer: ActionObserver): void {
    this.actionObservers.push(observer);
  }

  public detachActions(observerToRemove: ActionObserver): void {
    this.actionObservers = this.actionObservers.filter((observer) => observerToRemove !== observer);
  }

  private notifyAction(action: Action): void {
    this.actionObservers.forEach((observer) => {
      observer(action);
    });
  }

  public reevaluate(): void {
    super.evaluate();
  }

  public onAction(action: Action): void {
    this.notifyAction(action);
  }

  public saveToBrowser(): void {
    if (this.catalog) {
      const f = this.catalog.factsToObject(this.catalog);
      localStorage.setItem('anketa-' + this.catalog.id + '-facts', JSON.stringify(f));
    }
  }

  public loadFromBrowser(): void {
    if (this.catalog) {
      const storedJSON = localStorage.getItem('anketa-' + this.catalog.id + '-facts');
      if (storedJSON) {
        const stored = JSON.parse(storedJSON);
        this.catalog.factsFromObject(stored);
      }
    }
  }

  public get locale(): string {
    return this.i18nContext.locale.baseName;
  }

  public set locale(val: string) {
    this.i18nContext.locale = new Intl.Locale(val);
    this.i18n = {
      // mapping: language_mappings[language as keyof LanguageMapping],
      formatNumber: (value: number) => this.i18nContext.formatNumber(value),
    };
  }

  public componentForItem(item: Item): JSX.Element {
    return (
      <div>
        Unhandled item type: <pre>{JSON.stringify(item.save, null, 2)}</pre>
      </div>
    );
  }

  public childrenForItem(item: Item, rootPath?: string): JSX.Element[] {
    const result = new Array<JSX.Element>();
    item.children.forEach((child: Hierarchical) => {
      if (child instanceof ItemObject) {
        if (child.type === ItemType.Row) {
          result.push(<RowCard key={child.path} row={child as Row}></RowCard>);
        }
        if (child.type === ItemType.Matrix) {
          result.push(
            <MatrixCard key={child.path} matrix={child as Matrix} stripes={true}></MatrixCard>
          );
        }
        if (child.type === ItemType.Group) {
          result.push(<GroupCard key={child.path} group={child as Group}></GroupCard>);
        }
        if (child.type === ItemType.Text) {
          result.push(<TextCard key={child.path} text={child as Text}></TextCard>);
        }
        if (child.type === ItemType.Section) {
          const inPath = !rootPath || child.inPath(rootPath ?? 'x');
          if (rootPath && rootPath !== '' && !inPath) {
            return;
          }
          result.push(<SectionCard key={child.path} section={child as Section}></SectionCard>);
        }
        if (child.type === ItemType.Action) {
          result.push(<ActionButton key={child.path} action={child as Action}></ActionButton>);
        }
        // console.log(isQuestion(child), child)
        if (isQuestion(child)) {
          result.push(<QuestionCard key={child.path} question={child}></QuestionCard>);
        }
      }
    });
    return result;
  }
}

export const AnketaContext = createContext<AnketaEuiContext>(
  new AnketaEuiContext(DefaultCatalog.instance, 'en')
);

/** Finds the item with this path, or undefined. */
export function findByPath(root: Item, path: string): Item | undefined {
  if (path === '') {
    return undefined;
  }
  let found: Item | undefined;
  root.children.forAny((child: Hierarchical) => {
    if (found === undefined && child instanceof ItemObject && child.path === path) {
      found = child;
    }
  });
  return found;
}

/**
 * The part of a catalog shown when it opens: the section named in the URL's hash,
 * otherwise the first visible section (the index of the BSI catalog).
 */
export function defaultFocus(catalog: Item): string {
  const fromHash = decodeURIComponent(window.location.hash.replace(/^#/, ''));
  const hashed = findByPath(catalog, fromHash);
  if (hashed !== undefined && hashed.type === ItemType.Section) {
    return hashed.path;
  }
  let first = '';
  catalog.children.forEach((child: Hierarchical) => {
    if (
      first === '' &&
      child instanceof ItemObject &&
      child.type === ItemType.Section &&
      (child as Section).visible
    ) {
      first = child.path;
    }
  });
  // without any section, '' shows the whole catalog (it is made of groups only)
  return first;
}

export const AnketaContextProvider = ({
  catalog,
  locale,
  children,
}: AnketaContextProviderProps): JSX.Element => {
  const nextEvaluationId = (): any => {
    setEvaluationId((prevEvaluation: any): any => ({
      evaluationId: (prevEvaluation.evaluationId as number) + 1,
      nextEvaluationId,
    }));
  };
  const setFocus = (itemPath: string): any => {
    setFocusItem({ focusItem: itemPath, setFocus });
    if (itemPath !== '') {
      window.history.replaceState(null, '', '#' + itemPath);
    }
  };

  const [ctx, setCtx] = useState<AnketaEuiContext | undefined>();
  const [evaluationId, setEvaluationId] = useState({ evaluationId: 0, nextEvaluationId });
  // '' until something is chosen: the catalog's default focus applies (issue #10)
  const [focusItem, setFocusItem] = useState({ focusItem: '', setFocus });

  useEffect(() => {
    if (!ctx) {
      setCtx(new AnketaEuiContext(catalog, locale));
    } else {
      if (locale.toLowerCase() !== ctx.i18nContext.locale.baseName.toLowerCase()) {
        const newCtx = new AnketaEuiContext(catalog, locale);
        newCtx.catalog = ctx.catalog;
        setCtx(newCtx);
      } else if (catalog?.id !== ctx.catalog.id) {
        setFocusItem((prev) => ({ ...prev, focusItem: '' }));
        setCtx(new AnketaEuiContext(catalog, locale));
      }
    }
  }, [ctx, catalog, locale]);

  useEffect(() => {
    ctx?.loadFromBrowser();
  }, [ctx, catalog]);

  if (!ctx) {
    return <div />;
  }
  const focus =
    focusItem.focusItem !== '' && findByPath(ctx.catalog, focusItem.focusItem) !== undefined
      ? focusItem.focusItem
      : defaultFocus(ctx.catalog);
  return (
    <EvaluationContext.Provider
      value={{
        evaluationId: evaluationId.evaluationId,
        nextEvaluationId: evaluationId.nextEvaluationId,
        focusItem: focus,
        setFocus: focusItem.setFocus,
      }}
    >
      <AnketaContext.Provider value={ctx}>
        <EuiContext i18n={ctx.i18n}>{children}</EuiContext>
      </AnketaContext.Provider>
    </EvaluationContext.Provider>
  );
};
