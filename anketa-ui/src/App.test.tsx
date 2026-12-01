import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import App from './App';
import { DEFAULT_CATALOG_ID, initialCatalogId, loadCatalog } from './catalogs';

describe('catalog selection', () => {
  test('the BSI catalog is the demo default', () => {
    expect(DEFAULT_CATALOG_ID).toBe('bsi2023');
    expect(initialCatalogId('')).toBe('bsi2023');
    expect(initialCatalogId('?catalog=test')).toBe('test');
    expect(initialCatalogId('?catalog=unknown')).toBe('bsi2023');
  });

  test('every switch gets a fresh copy of the catalog', async () => {
    const a = await loadCatalog('bsi2023');
    const b = await loadCatalog('bsi2023');
    expect(a.id).toBe('bsi2023');
    expect(a).not.toBe(b);
  });
});

describe('App in demo mode (no backend)', () => {
  beforeEach(() => {
    // no backend: /api/keycloak.json is not there
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('not found', { status: 404 }))
    );
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test('shows the BSI catalog without signing in', async () => {
    render(<App />);
    await waitFor(() => expect(screen.getByText('Demo mode')).toBeInTheDocument(), {
      timeout: 30_000,
    });
    expect(screen.getAllByText(/BSI Katalog 2023 Edition/).length).toBeGreaterThan(0);
    expect(window.location.search).toContain('catalog=bsi2023');
    expect(document.title).toBe('anketa · BSI 2023');
  });
});
