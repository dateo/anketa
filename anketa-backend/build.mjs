// Bundles the backend with anketa-core (a TypeScript workspace package) and
// its dependencies into dist/index.js. The backend's own npm dependencies
// stay external and are installed next to it.
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));
const external = Object.keys(pkg.dependencies).filter((name) => name !== '@dateo/anketa-core');

await build({
  entryPoints: ['src/index.ts'],
  outfile: 'dist/index.js',
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node22',
  sourcemap: true,
  // compile the workspace's anketa-core from its sources
  conditions: ['source'],
  external,
  // bundled CommonJS modules (yaml, moment) call require() for node built-ins
  banner: {
    js: "import { createRequire as __createRequire } from 'node:module'; const require = __createRequire(import.meta.url);",
  },
});
