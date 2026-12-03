import { defaultServerConditions } from 'vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'anketa-core',
          root: './anketa-core',
          globals: true,
          environment: 'node',
          include: ['src/**/*.test.ts'],
          setupFiles: ['./src/test/setup-test.ts'],
        },
      },
      './anketa-ui/vite.config.ts',
      {
        // the workspace's anketa-core is compiled from its sources
        ssr: { resolve: { conditions: ['source', ...defaultServerConditions] } },
        test: {
          name: 'anketa-backend',
          root: './anketa-backend',
          environment: 'node',
          include: ['src/**/*.test.ts'],
        },
      },
    ],
    coverage: {
      provider: 'v8',
      include: ['anketa-*/src/**'],
      exclude: ['**/*.test.*', '**/test/**'],
    },
  },
});
