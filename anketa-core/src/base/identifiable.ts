import { type Identifiable } from './types';
import { type Serializable } from './serializable';

// Alphanumeric runs joined by single '-' or '_'. Written so that every character
// has exactly one way to match: the former `([a-zA-Z0-9\-_]{0,1}[a-zA-Z0-9]+)*`
// backtracked exponentially on an invalid tail.
export const MAX_ID_LENGTH = 36; // a canonical UUID
export const validId = /^[a-zA-Z0-9]+(?:[-_][a-zA-Z0-9]+)*$/;
export const validPath = /^[a-zA-Z0-9]+(?:[-_./][a-zA-Z0-9]+)*$/;

/**
 * Returns why `id` is not a valid item id (a string of alphanumeric runs
 * joined by single '-' or '_', at most MAX_ID_LENGTH characters), or
 * undefined when it is valid.
 */
export function idError(id: unknown): string | undefined {
  if (typeof id !== 'string') {
    return `id ${JSON.stringify(id)} is not a string`;
  }
  if (id === '') {
    return 'id must not be empty';
  }
  if (id.length > MAX_ID_LENGTH) {
    return `id ${id} is with a length of ${id.length} too long.`;
  }
  if (!validId.test(id)) {
    return `'${id}' is not a valid id.`;
  }
  return undefined;
}

export function isIdentifiyable(object: unknown): object is Identifiable {
  return Object.prototype.hasOwnProperty.call(object, 'id');
}

// Base class for everything that has an ID as part of a path
// an id must start and end with an charactor or number any may contain. It may be segmented using dashes and underscores.
// an id may be MAX_ID_LENGTH (36, a UUID) characters at most.
export class PathSegment implements Identifiable, Serializable {
  _id!: string;

  constructor(id: string) {
    this.id = id;
  }

  public read(o: any): this {
    if (!Object.prototype.hasOwnProperty.call(o, 'id')) {
      throw new Error("attribute 'id' is missing");
    } else {
      this.id = o.id;
    }
    return this;
  }

  public save(): any {
    return {
      id: this.id,
    };
  }

  get id(): string {
    return this._id;
  }

  set id(id: string) {
    const err = idError(id);
    if (err !== undefined) {
      throw new Error(err);
    }
    this._id = id;
  }
}

// Base class for everything that has an ID in form of a path
// the id must be a combination of path segments
export class Path implements Identifiable, Serializable {
  _id!: string;

  constructor(id: string) {
    this.id = id;
  }

  public read(o: any): this {
    if (!Object.prototype.hasOwnProperty.call(o, 'id')) {
      if (this._id === '') {
        throw new Error("attribute 'id' is missing");
      }
    } else {
      this.id = o.id;
    }
    return this;
  }

  public save(): any {
    return {
      id: this.id,
    };
  }

  get id(): string {
    return this._id;
  }

  set id(id: string) {
    if (id === '') {
      throw new Error('id must not be empty');
    }
    if (!validPath.test(id)) {
      throw new Error('not a valid path.');
    }
    if (id.length > 1024) {
      throw new Error('id is too long.');
    }
    this._id = id;
  }

  // path is also always the id
  get path(): string {
    return this._id;
  }
}
