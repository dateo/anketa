import react from '@vitejs/plugin-react';
import { defaultClientConditions } from 'vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  // a dependency of OUI reads Node's global; the browser calls it globalThis
  define: { global: 'globalThis' },
  // the workspace's anketa-core is compiled from its sources
  resolve: { conditions: ['source', ...defaultClientConditions] },
  server: {
    port: 3000,
    // the backend serves the facts API and the Keycloak settings
    proxy: {
      '/api': {
        target: process.env.ANKETA_BACKEND_URL ?? 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  build: {
    sourcemap: true,
    chunkSizeWarningLimit: 4096,
  },
  test: {
    name: 'anketa-ui',
    root: import.meta.dirname,
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./src/test/setup.ts'],
    testTimeout: 60_000,
  },
});
