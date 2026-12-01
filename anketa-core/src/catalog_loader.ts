import { parse } from 'yaml';
import { ComplexFactory } from './base';
import { CatalogObject } from './catalog_object';
import { Link, Location, User } from './complex';
// questions in generated catalogs reference audit.* types; importing the
// audit catalog registers it with the CatalogFactory
import './audit_catalog';

let complexTypesRegistered = false;

/** Registers the complex types (Link, User, Location) that catalogs can reference. */
export function registerDefaultComplexTypes(): void {
  if (complexTypesRegistered) {
    return;
  }
  ComplexFactory.registerClass({
    name: 'Link',
    Constructor: Link as new (init?: any) => Link,
    form: Link.getForm,
  });
  ComplexFactory.registerClass({
    name: 'User',
    Constructor: User as new (init?: any) => User,
    form: User.getForm,
  });
  ComplexFactory.registerClass({
    name: 'Location',
    Constructor: Location as new (init?: any) => Location,
    form: Location.getForm,
  });
  complexTypesRegistered = true;
}

/** Builds a catalog from its serialized form (the output of `catalog.save()`). */
export function catalogFromObject(o: any): CatalogObject {
  registerDefaultComplexTypes();
  if (o === null || typeof o !== 'object' || typeof o.id !== 'string') {
    throw new Error('not a catalog: attribute "id" is missing');
  }
  const catalog = new CatalogObject(o.id, o.title ?? o.id);
  catalog.read(o);
  return catalog;
}

/** Parses a catalog from YAML, e.g. catalogs/bsi2023.yml. */
export function catalogFromYaml(src: string): CatalogObject {
  return catalogFromObject(parse(src, { maxAliasCount: -1 }));
}
