import type { Metadata, Viewport } from 'next';

import { DEFAULT_OG_IMAGE } from '@/lib/constants';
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

/**
 * Social preview (Open Graph and X card) that matches the page's own title
 * and description. Without it a page inherits the homepage's from the root
 * layout, so a shared link to it would be titled as the homepage.
 */
export function socialPreview(title: string, description: string, url: string): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: { type: 'website', siteName: 'Orbitra Tech', url, title, description, images: [DEFAULT_OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [DEFAULT_OG_IMAGE.url] },
  };
}
