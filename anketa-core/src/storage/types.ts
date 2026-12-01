import { type Fact } from '../base';
import { type subscriptionFunction } from '../pubsub';
// eslint-disable-next-line no-useless-escape
export const RE_FIXED_PREFIX = /^(\.?([^\*>\.]+))/;

export interface StorageSettings {
  name: string;
}

export interface Storage {
  open: (config?: StorageSettings) => Promise<void>;
  close: () => void;
  get: (path: string) => Promise<Fact<any> | null>;
  set: (path: string, fact: Fact<any>) => Promise<Fact<any>>;
  keys: (path: string) => Promise<IterableIterator<string>>;
  delete: (path: string) => Promise<boolean>;
  clear: () => Promise<void>;

  subscribe: (pattern: string, notify: subscriptionFunction<Fact<any>>, pushsync: boolean) => void;
  unsubscribe: (pattern: string, notify?: subscriptionFunction<Fact<any>>) => boolean;
}
