// Builds the npm package: dist/index.js and dist/base.js (ESM, the
// dependencies stay external) and the type declarations in dist/types.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { build } from 'esbuild';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));
rmSync(new URL('./dist', import.meta.url), { recursive: true, force: true });

await build({
  entryPoints: { index: 'src/index.ts', base: 'src/base/index.ts' },
  outdir: 'dist',
  bundle: true,
  splitting: true,
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  sourcemap: true,
  external: Object.keys(pkg.dependencies),
  logLevel: 'warning',
});

execFileSync('npx', ['tsc', '-p', 'tsconfig.build.json'], { stdio: 'inherit' });

// The declarations must work for every module resolution, Node's included:
// relative imports get their .js (or /index.js), and the side-effect
// imports of moment's locales (no typings, no types needed) are dropped.
const types = new URL('./dist/types', import.meta.url).pathname;
const specifier = /((?:from|import)\s*\(?\s*)'(\.{1,2}\/[^']*)'/g;
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      walk(path);
    } else if (path.endsWith('.d.ts')) {
      const src = readFileSync(path, 'utf8');
      const out = src
        .replace(/^import 'moment\/locale\/[^']*';\n/gm, '')
        .replace(specifier, (all, lead, spec) => {
          if (spec.endsWith('.js')) {
            return all;
          }
          const target = resolve(dirname(path), spec);
          if (existsSync(target + '.d.ts')) {
            return `${lead}'${spec}.js'`;
          }
          if (existsSync(join(target, 'index.d.ts'))) {
            return `${lead}'${spec}/index.js'`;
          }
          throw new Error(`${path}: cannot resolve ${spec}`);
        });
      if (out !== src) {
        writeFileSync(path, out);
      }
    }
  }
}
walk(types);
