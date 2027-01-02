import type { CSSProperties } from 'react';

import { cn } from '@/lib/utils';

const BODIES = {
  orbitra: { src: '/space/planet-orbitra.webp', size: 900 },
  moon: { src: '/space/planet-moon.webp', size: 420 },
  ringed: { src: '/space/planet-ringed.webp', size: 760 },
} as const;

/**
 * A planet or moon placed behind a section. It drifts against the scroll
 * (`.space-body` in app/space.css); `shift` is how far, in pixels, it travels
 * each way. Position and width come from `className`. Decorative.
 */
export function SpaceBody({
  body,
  className,
  shift = 90,
  spin = 8,
}: {
  body: keyof typeof BODIES;
  className?: string;
  shift?: number;
  /** Degrees it turns over its pass through the viewport. */
  spin?: number;
}) {
  const { src, size } = BODIES[body];
  return (
    // Already a small WebP, sized for high-density screens, so next/image has nothing to add.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=''
      aria-hidden
      width={size}
      height={size}
      loading='lazy'
      decoding='async'
      className={cn('space-body', className)}
      style={{ '--shift': `${shift}px`, '--spin': `${spin}deg` } as CSSProperties}
    />
  );
}
