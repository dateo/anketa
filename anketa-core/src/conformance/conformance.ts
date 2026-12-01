// Runs anketa conformance cases against this (the TypeScript reference)
// implementation. The suite itself lives in the anketa-server repository
// (conformance/); its format is described in spec/conformance.md there.

import { parse } from 'yaml';
import { Evaluator } from '../base/evaluator';
import { QuestionType } from '../base/types';
import { type Hierarchical } from '../base/types';
import { CatalogFactory } from '../catalog_factory';
import { catalogFromObject, catalogFromYaml } from '../catalog_loader';
import { type CatalogObject } from '../catalog_object';
import { Group } from '../group';
import { QuestionObject } from '../question_object';
import { ExecutionContext } from '../runtime/execution_context';
import { MessageCollection } from '../i18n/message_context';
import { Severity } from '../validation/diagnostic';

export type AnswerValue = string | number | boolean | Array<string | number> | null;

export interface ConformanceStep {
  answers?: Record<string, AnswerValue>;
}

/** A catalog (inline, in its serialized form) that loading must reject. */
export interface RejectCase {
  description: string;
  catalog: unknown;
}

export interface ConformanceCase {
  name: string;
  description?: string;
  /** file name in conformance/catalogs/; required together with steps */
  catalog?: string;
  /** the current time for formulas that read `now` (ISO 8601); default 2026-01-01T00:00:00Z */
  now?: string;
  steps?: ConformanceStep[];
  rejects?: RejectCase[];
}

export const DEFAULT_NOW = '2026-01-01T00:00:00Z';

export interface ItemState {
  visible: boolean;
  required?: boolean;
  readonly?: boolean;
  value?: unknown;
}

export interface StepResult {
  items: Record<string, ItemState>;
  errors: Record<string, string[]>;
}

export interface RejectResult {
  description: string;
  rejected: boolean;
}

export interface CaseResult {
  name: string;
  steps?: StepResult[];
  rejects?: RejectResult[];
}

export function parseCase(src: string): ConformanceCase {
  const c = parse(src) as ConformanceCase;
  const hasSteps = typeof c?.catalog === 'string' && Array.isArray(c.steps);
  const hasRejects = Array.isArray(c?.rejects);
  if (typeof c?.name !== 'string' || (!hasSteps && !hasRejects)) {
    throw new Error('a case needs a name and catalog with steps, or rejects');
  }
  if ((c.catalog !== undefined || c.steps !== undefined) && !hasSteps) {
    throw new Error('a case needs both catalog and steps');
  }
  return c;
}

// The path of an item inside its catalog: the catalog id is not part of it,
// matching the paths formulas use.
function relativePath(catalog: CatalogObject, item: Hierarchical): string {
  return item.path.substring(catalog.id.length + 1);
}

function hasEvaluator(item: object): boolean {
  return Object.values(item).some((v) => v instanceof Evaluator);
}

// JSON has no NaN or Infinity; the suite writes them as strings, so an
// implementation has to produce them exactly where the reference does.
function jsonValue(v: unknown): unknown {
  if (typeof v === 'number' && !Number.isFinite(v)) {
    return String(v);
  }
  if (v instanceof Date) {
    return v.toISOString();
  }
  if (Array.isArray(v)) {
    return v.map(jsonValue);
  }
  return v;
}

// Error codes are the message keys of the diagnostics. Validators that
// register per-instance keys append "/<number>"; that suffix is not part of
// the code.
function errorCode(summary: unknown): string {
  return String(summary).replace(/\/\d+$/, '');
}

/** Loads each catalog of `rejects` and records whether loading failed. */
export function runRejects(c: ConformanceCase): RejectResult[] {
  return (c.rejects ?? []).map((r) => {
    let rejected = false;
    try {
      catalogFromObject(r.catalog);
    } catch {
      rejected = true;
    }
    return { description: r.description, rejected };
  });
}

/**
 * Runs a case: applies its steps to the catalog (catalogSource) and records
 * the observed state after each step, and checks the catalogs of `rejects`.
 */
export function runCase(c: ConformanceCase, catalogSource?: string): CaseResult {
  const result: CaseResult = { name: c.name };
  if (c.steps !== undefined) {
    if (catalogSource === undefined) {
      throw new Error(`${c.name}: the catalog is missing`);
    }
    result.steps = runSteps(c, catalogSource);
  }
  if (c.rejects !== undefined) {
    result.rejects = runRejects(c);
  }
  return result;
}

function runSteps(c: ConformanceCase, catalogSource: string): StepResult[] {
  const catalog = catalogFromYaml(catalogSource);
  const ctx = new ExecutionContext(catalog);
  const items = [...catalog.children.getFlatMap().values()];
  const answered = new Set<string>();
  const steps: StepResult[] = [];

  for (const step of c.steps ?? []) {
    for (const [path, value] of Object.entries(step.answers ?? {})) {
      const item = catalog.item(path);
      if (!(item instanceof QuestionObject)) {
        throw new Error(`${c.name}: ${path} is not a question`);
      }
      // answers to date questions are ISO 8601 strings in the suite; the UI's
      // date editor stores a Date, so the runner does the same. A string that
      // is no date stays a string (the UI cannot produce one; the suite uses it
      // to test validation).
      const asDate =
        item.questionType === QuestionType.Date && typeof value === 'string'
          ? new Date(value)
          : undefined;
      const fact =
        value === null
          ? undefined
          : asDate !== undefined && !Number.isNaN(asDate.getTime())
            ? asDate
            : value;
      item.setFactValue(fact as any);
      answered.add(path);
    }
    ctx.evaluate();

    const result: StepResult = { items: {}, errors: {} };
    for (const item of items) {
      const path = relativePath(catalog, item);
      if (item instanceof QuestionObject) {
        if (hasEvaluator(item) || answered.has(path)) {
          const state: ItemState = {
            visible: item.visible,
            required: item.required,
            readonly: item.readonly,
          };
          if (item.fact.raw !== undefined) {
            state.value = jsonValue(item.fact.raw);
          }
          result.items[path] = state;
        }
        const codes = [...item.validate(ctx).diagnostics]
          .filter((d) => d.severity === Severity.Error)
          .map((d) => errorCode(d.summary))
          .sort();
        if (codes.length > 0) {
          result.errors[path] = codes;
        }
      } else if (item instanceof Group && hasEvaluator(item)) {
        result.items[path] = { visible: item.visible };
      }
    }
    steps.push(result);
  }
  return steps;
}

/**
 * The built-in messages: option lists (yes/no, Likert scales, countries, job
 * titles, ...) and the texts of validator errors, as registered by the core.
 * Catalogs reference them by key, so every implementation needs the same set.
 * Keys are sorted; each maps language -> text.
 */
export function builtinMessages(): Record<string, Record<string, string>> {
  const out: Record<string, Record<string, string>> = {};
  const keys = [...MessageCollection.Global.keys()].sort();
  for (const key of keys) {
    const msg = MessageCollection.Global.get(key) as any;
    const translations = msg?.translations as Map<string, string> | undefined;
    if (translations === undefined) {
      continue;
    }
    out[key] = Object.fromEntries(
      [...translations.entries()].sort(([a], [b]) => a.localeCompare(b))
    );
  }
  return out;
}

/**
 * The built-in catalogs (`default`, `audit`) in their serialized form, by
 * catalog id. Question references (`questionType: audit.degree_of_fulfulment`)
 * resolve against them, so every implementation needs the same set.
 */
export function builtinCatalogs(): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const name of CatalogFactory.names()) {
    out[name] = (CatalogFactory.instance(name) as CatalogObject).save();
  }
  return out;
}
