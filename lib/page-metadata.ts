import type { Metadata, Viewport } from 'next';

import { markdownUrl } from '@/lib/md/format';

/**
 * Self-canonical plus `<link rel="alternate" type="text/markdown">` pointing
 * at the page's markdown twin. Only use it for pages in lib/md/registry.ts.
 */
export function markdownAlternates(path: string): Metadata['alternates'] {
  return { canonical: path, types: { 'text/markdown': markdownUrl(path) } };
}

/** Browser chrome colour for pages in the space theme (components/space). */
export const SPACE_VIEWPORT: Viewport = { themeColor: '#060a19', colorScheme: 'dark' };
