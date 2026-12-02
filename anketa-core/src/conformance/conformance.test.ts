// The anketa conformance suite (anketa-server/conformance) run against the
// TypeScript reference.
//
//   ANKETA_CONFORMANCE=<path to anketa-server/conformance> npm test
//     checks every case against conformance/expected/<case>.json
//   ANKETA_CONFORMANCE_WRITE=1 additionally (re)writes the expected files:
//     the TypeScript core is the reference that generates them.
//
// Without ANKETA_CONFORMANCE the suite is skipped.

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import '../index';
import { afterEach, vi } from 'vitest';
import { builtinCatalogs, builtinMessages, DEFAULT_NOW, parseCase, runCase } from './conformance';

// Date methods in formulas (getFullYear, ...) use the local time zone in
// JavaScript; the suite is defined in UTC.
process.env.TZ = 'UTC';

const dir = process.env.ANKETA_CONFORMANCE;
const write = process.env.ANKETA_CONFORMANCE_WRITE === '1';
const cases = dir
  ? readdirSync(join(dir, 'cases'))
      .filter((f) => f.endsWith('.yml'))
      .sort()
  : [];

describe.skipIf(!dir)('anketa conformance suite', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  // spec/builtin-messages.json, next to conformance/ in anketa-server
  test('built-in messages', () => {
    const file = join(dir as string, '..', 'spec', 'builtin-messages.json');
    const actual = builtinMessages();
    if (write) {
      writeFileSync(file, JSON.stringify(actual, null, 2) + '\n');
    }
    expect(actual).toEqual(JSON.parse(readFileSync(file, 'utf8')));
  });

  // spec/builtin-catalogs.json: the catalogs question references resolve against
  test('built-in catalogs', () => {
    const file = join(dir as string, '..', 'spec', 'builtin-catalogs.json');
    const actual = builtinCatalogs();
    if (write) {
      writeFileSync(file, JSON.stringify(actual, null, 2) + '\n');
    }
    expect(actual).toEqual(JSON.parse(readFileSync(file, 'utf8')));
  });

  test.each(cases)('%s', (file) => {
    const c = parseCase(readFileSync(join(dir as string, 'cases', file), 'utf8'));
    const catalog =
      c.catalog !== undefined
        ? readFileSync(join(dir as string, 'catalogs', c.catalog), 'utf8')
        : undefined;
    // formulas read `now`; a case fixes it so results do not depend on the clock
    vi.useFakeTimers({ now: new Date(c.now ?? DEFAULT_NOW), toFake: ['Date'] });
    const actual = runCase(c, catalog);
    const expectedFile = join(dir as string, 'expected', file.replace(/\.yml$/, '.json'));
    if (write) {
      writeFileSync(expectedFile, JSON.stringify(actual, null, 2) + '\n');
    }
    expect(existsSync(expectedFile), `missing ${expectedFile}`).toBe(true);
    expect(actual).toEqual(JSON.parse(readFileSync(expectedFile, 'utf8')));
  });
});
