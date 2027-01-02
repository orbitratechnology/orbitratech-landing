import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';
import { DescentBackdrop } from './DescentBackdrop';
import { ScrollFx } from './ScrollFx';
import { SpaceBackdrop } from './SpaceBackdrop';

/**
 * Wraps a page in the space theme: dark colour tokens (`.space-theme` in
 * tokens.css), a backdrop that moves with the scroll, and the scroll-effect
 * fallback.
 *
 * `scene` picks the backdrop: `space` is deep space with nebulae and planets;
 * `descent` starts in the night sky and comes down to a beach by the foot of
 * the page (app/descent.css).
 */
export function SpaceTheme({
  children,
  scene = 'space',
}: {
  children: ReactNode;
  scene?: 'space' | 'descent';
}) {
  return (
    <div className={cn('space-theme', scene === 'descent' && 'space-theme--descent')}>
      {scene === 'descent' ? <DescentBackdrop /> : <SpaceBackdrop />}
      <ScrollFx />
      {children}
    </div>
  );
}
