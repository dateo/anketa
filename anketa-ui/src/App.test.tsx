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
    await waitFor(() => expect(screen.getByText('Demo-Modus')).toBeInTheDocument(), {
      timeout: 30_000,
    });
    expect(screen.getAllByText(/BSI Katalog 2023 Edition/).length).toBeGreaterThan(0);
    expect(window.location.search).toContain('catalog=bsi2023');
    expect(document.title).toBe('anketa · BSI 2023');
  });

  // issue #10: the index shows when the catalog opens, without a click in the tree
  test('opens the BSI catalog on its index', async () => {
    render(<App />);
    await waitFor(() => expect(document.querySelector('.likert')).not.toBeNull(), {
      timeout: 30_000,
    });
    expect(screen.getByRole('heading', { level: 2, name: 'Index' })).toBeInTheDocument();
  });

  // issue #13: groups are plain tree entries; their questions stay in the main panel
  test('the test catalog tree lists groups, not forms', async () => {
    window.history.replaceState(null, '', '/?catalog=test');
    render(<App />);
    const tree = await waitFor(() => screen.getByRole('tree'), { timeout: 30_000 });
    expect(tree.querySelector('input, select, textarea')).toBeNull();
    expect(tree.textContent).toContain('Persönliche Daten');
    window.history.replaceState(null, '', '/');
  });

  // issue #11: every Likert answer has a label, shown when the answers stack on a phone
  test('Likert answers carry their labels', async () => {
    window.history.replaceState(null, '', '/?catalog=test');
    render(<App />);
    await waitFor(() => expect(document.querySelector('.likert')).not.toBeNull(), {
      timeout: 30_000,
    });
    const radios = document.querySelectorAll<HTMLInputElement>('.likert input[type=radio]');
    expect(radios.length).toBeGreaterThan(0);
    radios.forEach((r) => expect(r.closest('label')?.textContent).not.toBe(''));
    window.history.replaceState(null, '', '/');
  });
});
