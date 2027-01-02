import type { ReactNode } from 'react';

import { ScrollFx } from './ScrollFx';
import { SpaceBackdrop } from './SpaceBackdrop';

/**
 * Wraps a page in the space theme: dark colour tokens (`.space-theme` in
 * tokens.css), the parallax backdrop, and the scroll-effect fallback.
 */
export function SpaceTheme({ children }: { children: ReactNode }) {
  return (
    <div className='space-theme'>
      <SpaceBackdrop />
      <ScrollFx />
      {children}
    </div>
  );
}
