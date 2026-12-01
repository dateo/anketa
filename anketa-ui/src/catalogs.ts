import { type Catalog, catalogFromYaml } from 'anketa-core';
import { TestCatalog } from './test_catalog';

export interface CatalogEntry {
  id: string;
  label: string;
  load: () => Promise<Catalog>;
}

// The YAML catalogs live in /catalogs and are loaded on demand, so the
// 5 MB BSI catalog is a separate chunk instead of part of the main bundle.
export const CATALOGS: CatalogEntry[] = [
  {
    id: 'bsi2023',
    label: 'BSI 2023',
    load: async () => catalogFromYaml((await import('../../catalogs/bsi2023.yml?raw')).default),
  },
  {
    id: 'isms',
    label: 'Isms',
    load: async () => catalogFromYaml((await import('../../catalogs/isms.yml?raw')).default),
  },
  {
    id: 'test',
    label: 'Test',
    load: async () => TestCatalog.instance,
  },
];

/** The BSI IT-Grundschutz catalog is the demo case. */
export const DEFAULT_CATALOG_ID = 'bsi2023';

export function initialCatalogId(search: string = window.location.search): string {
  const requested =
    new URLSearchParams(search).get('catalog') ?? import.meta.env.VITE_DEFAULT_CATALOG;
  return CATALOGS.some((c) => c.id === requested) ? (requested as string) : DEFAULT_CATALOG_ID;
}

const cache = new Map<string, Promise<Catalog>>();

/** Loads a catalog once and hands out fresh copies, so answers do not leak between switches. */
export async function loadCatalog(id: string): Promise<Catalog> {
  const entry = CATALOGS.find((c) => c.id === id);
  if (entry === undefined) {
    throw new Error(`unknown catalog ${id}`);
  }
  let pending = cache.get(id);
  if (pending === undefined) {
    pending = entry.load();
    cache.set(id, pending);
    pending.catch(() => cache.delete(id));
  }
  return (await pending).clone();
}
