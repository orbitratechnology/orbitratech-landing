import type { CSSProperties } from 'react';

import { cn } from '@/lib/utils';

interface BorderBeamProps {
  size?: number;
  duration?: number;
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
  className?: string;
  style?: CSSProperties;
  reverse?: boolean;
  initialOffset?: number;
  borderWidth?: number;
}

/**
 * A light that travels around the card border. Pure CSS (`offset-path` plus a
 * keyframe on `offset-distance`, see `.border-beam` in globals.css), so it
 * renders on the server and ships no JavaScript. Paused for reduced motion.
 */
export function BorderBeam({
  className,
  size = 50,
  delay = 0,
  duration = 6,
  colorFrom = 'var(--color-accent)',
  colorTo = 'var(--color-accent-strong)',
  style,
  reverse = false,
  initialOffset = 0,
  borderWidth = 1,
}: BorderBeamProps) {
  return (
    <div
      className='pointer-events-none absolute inset-0 rounded-[inherit] border-(length:--border-beam-width) border-transparent mask-[linear-gradient(transparent,transparent),linear-gradient(#000,#000)] mask-intersect [mask-clip:padding-box,border-box]'
      style={{ '--border-beam-width': `${borderWidth}px` } as CSSProperties}
      aria-hidden>
      <div
        className={cn(
          'border-beam absolute aspect-square bg-linear-to-l from-(--color-from) via-(--color-to) to-transparent',
          className,
        )}
        style={
          {
            width: size,
            offsetPath: `rect(0 auto auto 0 round ${size}px)`,
            '--color-from': colorFrom,
            '--color-to': colorTo,
            '--beam-from': `${initialOffset}%`,
            '--beam-to': `${100 + initialOffset}%`,
            animationDuration: `${duration}s`,
            animationDelay: `${-delay}s`,
            animationDirection: reverse ? 'reverse' : 'normal',
            ...style,
          } as CSSProperties
        }
      />
    </div>
  );
}
