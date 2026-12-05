import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/react';
// the browser build resolves @opensearch-project/oui to its es modules (the
// module field); Vitest takes lib. Test the es icon the app's components use.
import { EuiIcon } from '@opensearch-project/oui/es/eui_components/icon/icon';
import { describe, expect, test } from 'vitest';
import { registeredIcons } from './oui_icons';

// every iconType="…" the app's own components name
const namedInSource = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return namedInSource(path);
    if (!/\.tsx?$/.test(entry.name) || entry.name.includes('.test.')) return [];
    return [...readFileSync(path, 'utf8').matchAll(/iconType="(\w+)"/g)].map((m) => m[1]);
  });

describe('OUI icons', () => {
  test('every icon the app names is registered', () => {
    const named = [...new Set(namedInSource(import.meta.dirname))];
    expect(named.length).toBeGreaterThan(0);
    expect(named.filter((type) => !registeredIcons.includes(type))).toEqual([]);
  });

  test('a registered icon renders at once, without loading it', () => {
    for (const type of ['arrowDown', 'arrowRight', 'iInCircle', 'alert']) {
      const { container, unmount } = render(<EuiIcon type={type} />);
      const svg = container.querySelector('svg');
      expect(svg, type).not.toBeNull();
      expect(svg!.getAttribute('class'), type).not.toContain('isLoading');
      unmount();
    }
  });
});
