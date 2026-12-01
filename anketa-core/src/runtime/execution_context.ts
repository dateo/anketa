import { Evaluator, PropertyEvaluator, type EvaluatorValue } from '../base/evaluator';
import { type Hierarchical, type Item } from '../base/types';
import { CatalogObject } from '../catalog_object';
import { type Options } from '../i18n';
import { I18nContext, MessageCollection } from '../i18n/message_context';
import { type OptionMap } from '../i18n/options_map';
import { QuestionObject } from '../question_object';
import { evaluate } from './parser';

/** The properties of items that can hold a formula, in registration order. */
export const PROPERTIES = ['visible', 'required', 'readonly', 'expanded', 'navVisible', 'enabled'];

export class ExecutionContext {
  i18nContext: I18nContext;
  catalog: Item;
  readonly messages: MessageCollection;
  cacheToken: number = 0;
  evaluationId: number = 0;

  // hold what every you additionaly need here
  custom: any;

  constructor(catalog?: Item, i18nContext?: I18nContext, messages?: MessageCollection) {
    if (catalog === undefined) {
      catalog = new CatalogObject('empty', 'Empty');
    }
    this.catalog = catalog;
    if (i18nContext !== undefined) {
      this.i18nContext = i18nContext;
    } else {
      this.i18nContext = I18nContext.Global;
    }
    if (messages !== undefined) {
      this.messages = messages;
    } else {
      this.messages = MessageCollection.Global;
    }
    this.evaluate();
  }

  getOptions(options: Options): OptionMap {
    return this.messages.getOptions(options);
  }

  public getNextCacheToken(): number {
    return this.cacheToken++;
  }

  private deepen(obj: any): any {
    const result = {} as any;

    // For each object path (property key) in the object
    for (const objectPath in obj) {
      // Split path into component parts
      const parts = objectPath.split('.');

      // Create sub-objects along path as needed
      let target = result;
      while (parts.length > 1) {
        const part = parts.shift();
        if (typeof part === 'string') {
          target = target[part] = target[part] || {};
        }
      }
      // Set value at end of path
      try {
        target[parts[0]] = obj[objectPath];
      } catch (e) {
        console.warn('deepen', objectPath, obj, parts, e);
      }
    }
    // some additional veriables
    return result;
  }

  public evaluate(): void {
    const resolved = {} as any;

    const items = this.catalog.children.getFlatMap();
    const toResolveEvaluators = {} as any;
    resolved.now = new Date();

    items.forEach((item: Hierarchical) => {
      const id = item.path.substring(this.catalog.id.length + 1);
      if (item instanceof QuestionObject) {
        if (item.factEvaluator instanceof Evaluator) {
          toResolveEvaluators[id + '.value'] = item.factEvaluator;
          resolved[id + '.old'] = item.fact.raw;
          // debug('EVAL', id, item.factEvaluator.formula)
        } else {
          resolved[id + '.value'] = item.fact.raw;
          resolved[id + '.old'] = item.fact.raw;
          // console.debug('FACT', id + '.value', item.fact)
        }
      }
      for (const [key, value] of Object.entries(item)) {
        if (key === '_fact' || key === 'fact' || key === 'factEvaluator') {
          continue;
        }
        if (value instanceof Evaluator) {
          // a property with a formula is not known before its formula ran
          // (it is not pre-seeded with its previous value)
          const evalId = key.endsWith('Evaluator')
            ? id + '.' + key.substring(0, key.length - 9)
            : '$' + id + '.' + key;
          toResolveEvaluators[evalId] = value;
        }
      }
      // properties without a formula are known from the start
      const props = item as unknown as Record<string, unknown>;
      for (const prop of PROPERTIES) {
        if (
          Object.prototype.hasOwnProperty.call(props, prop) &&
          !(props[prop + 'Evaluator'] instanceof Evaluator)
        ) {
          resolved[id + '.' + prop] = props[prop];
        }
      }
    });

    // A dependency is the longest prefix of the member path that names a
    // known value or a formula (s.value for s.value.length, now for
    // now.getFullYear()); a path without one never resolves.
    const names = new Set<string>([...Object.keys(resolved), ...Object.keys(toResolveEvaluators)]);
    const itemDependency = (path: string): string | undefined => {
      const parts = path.split('.');
      for (let n = parts.length; n > 0; n--) {
        const prefix = parts.slice(0, n).join('.');
        if (names.has(prefix)) {
          return prefix;
        }
      }
      return undefined;
    };
    const dependencies = new Map<string, Array<string | undefined>>();
    for (const k of Object.keys(toResolveEvaluators)) {
      const evaluator = toResolveEvaluators[k] as Evaluator<EvaluatorValue>;
      dependencies.set(k, evaluator.dependencies.map(itemDependency));
    }
    const ready = (k: string): boolean =>
      (dependencies.get(k) ?? []).every(
        (d) => d !== undefined && Object.prototype.hasOwnProperty.call(resolved, d)
      );

    // Resolve in dependency order: an evaluator runs once everything it reads
    // is resolved. What is left when no progress is made (cycles, paths that do
    // not exist) is evaluated once with what is known.
    const runEvaluator = (k: string, deepened: any): void => {
      const evaluator = toResolveEvaluators[k] as Evaluator<EvaluatorValue>;
      let result;
      try {
        result = evaluate(evaluator.script, deepened);
      } catch (e) {
        result = undefined;
      }
      // properties hold booleans; undefined (also an error) gives the default
      if (evaluator instanceof PropertyEvaluator) {
        result = evaluator.propertyValue(result);
      }
      resolved[k] = result;
      setPath(deepened, k.split('.'), result);
      evaluator.setter(result);

      delete toResolveEvaluators[k];
    };

    let progress = true;
    while (progress && Object.keys(toResolveEvaluators).length > 0) {
      progress = false;
      const deepened = this.deepen(resolved);
      for (const k of Object.keys(toResolveEvaluators)) {
        if (ready(k)) {
          runEvaluator(k, deepened);
          progress = true;
        }
      }
    }
    if (Object.keys(toResolveEvaluators).length > 0) {
      const deepened = this.deepen(resolved);
      for (const k of Object.keys(toResolveEvaluators)) {
        runEvaluator(k, deepened);
      }
    }

    // console.trace('toResolve', toResolveEvaluators, resolved)
    this.evaluationId++;
    items.forEach((item: Hierarchical) => {
      if (item instanceof QuestionObject) {
        item.evaluationId = this.evaluationId;
      }
    });
  }
}

function setPath(target: any, path: string[], value: unknown): void {
  let node = target;
  for (let i = 0; i < path.length - 1; i++) {
    if (node[path[i]] === null || typeof node[path[i]] !== 'object') {
      node[path[i]] = {};
    }
    node = node[path[i]];
  }
  node[path[path.length - 1]] = value;
}
