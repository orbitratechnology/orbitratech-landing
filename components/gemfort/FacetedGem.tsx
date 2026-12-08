import { cn } from '@/lib/utils';

type Point = [number, number];

// A cushion-cut stone on a 200 × 200 grid: an outer girdle, a table, and the
// facets between them. Light comes from the top left, so facets facing it are
// paler and those facing away are deeper.
const GIRDLE: Point[] = [
  [42, 18], [158, 18], [184, 44], [184, 156], [158, 182], [42, 182], [16, 156], [16, 44],
];
const TABLE: Point[] = [
  [72, 58], [128, 58], [146, 76], [146, 124], [128, 142], [72, 142], [54, 124], [54, 76],
];
const CENTER: Point = [100, 100];

const PALETTES = {
  sapphire: ['#0b1f6b', '#11308f', '#1a46c4', '#2563eb', '#3b82f6', '#60a5fa', '#a5c8ff', '#dbe8ff'],
  ruby: ['#4c0519', '#7f1031', '#a3123a', '#c81e48', '#e11d48', '#fb5c7c', '#ffb3c1', '#ffe0e7'],
  emerald: ['#052e1f', '#064e35', '#047857', '#059669', '#10b981', '#34d399', '#a7f3d0', '#dcfdf0'],
} as const;

export type GemTone = keyof typeof PALETTES;

/** Shade index by facet direction: brighter toward the top-left light. */
function shadeFor(a: Point, b: Point, c: Point) {
  const cx = (a[0] + b[0] + c[0]) / 3 - CENTER[0];
  const cy = (a[1] + b[1] + c[1]) / 3 - CENTER[1];
  const toLight = (-cx - cy) / Math.hypot(cx || 1, cy || 1);
  return Math.max(0, Math.min(7, Math.round(3.5 + toLight * 3.2)));
}

function pts(...points: Point[]) {
  return points.map(([x, y]) => `${x},${y}`).join(' ');
}

const SPARKLES: Array<{ x: number; y: number; s: number; d: number }> = [
  { x: 52, y: 40, s: 9, d: 0 },
  { x: 150, y: 70, s: 6, d: 1.1 },
  { x: 120, y: 160, s: 7, d: 2.2 },
  { x: 34, y: 120, s: 5, d: 1.7 },
];

/**
 * A faceted gemstone drawn in SVG. Decorative: hidden from assistive tech.
 * `id` keeps gradient and clip ids unique when several gems share a page.
 */
export function FacetedGem({
  id,
  tone = 'sapphire',
  className,
  sparkles = true,
}: {
  id: string;
  tone?: GemTone;
  className?: string;
  sparkles?: boolean;
}) {
  const colors = PALETTES[tone];
  const facets: Array<{ points: string; fill: string }> = [];

  for (let i = 0; i < GIRDLE.length; i += 1) {
    const next = (i + 1) % GIRDLE.length;
    const crownA: [Point, Point, Point] = [GIRDLE[i], GIRDLE[next], TABLE[i]];
    const crownB: [Point, Point, Point] = [GIRDLE[next], TABLE[next], TABLE[i]];
    const tableT: [Point, Point, Point] = [TABLE[i], TABLE[next], CENTER];
    facets.push({ points: pts(...crownA), fill: colors[shadeFor(...crownA)] });
    facets.push({ points: pts(...crownB), fill: colors[Math.max(0, shadeFor(...crownB) - 1)] });
    facets.push({ points: pts(...tableT), fill: colors[Math.min(7, shadeFor(...tableT) + 1)] });
  }

  return (
    <svg viewBox='0 0 200 200' className={cn('overflow-visible', className)} aria-hidden='true' focusable='false'>
      <defs>
        <clipPath id={`${id}-clip`}>
          <polygon points={pts(...GIRDLE)} />
        </clipPath>
        <linearGradient id={`${id}-shine`} x1='0' x2='1' y1='0' y2='0'>
          <stop offset='0' stopColor='#fff' stopOpacity='0' />
          <stop offset='0.5' stopColor='#fff' stopOpacity='0.75' />
          <stop offset='1' stopColor='#fff' stopOpacity='0' />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        {facets.map((facet) => (
          <polygon
            key={facet.points}
            points={facet.points}
            fill={facet.fill}
            stroke='#ffffff'
            strokeOpacity='0.18'
            strokeWidth='0.6'
          />
        ))}
        <rect className='gf-gem-shine' x='0' y='-20' width='60' height='240' fill={`url(#${id}-shine)`} />
      </g>
      <polygon points={pts(...GIRDLE)} fill='none' stroke='#ffffff' strokeOpacity='0.35' strokeWidth='1' />
      {sparkles
        ? SPARKLES.map((spark) => (
            <path
              key={`${spark.x}-${spark.y}`}
              className='gf-twinkle'
              style={{ animationDelay: `${spark.d}s`, transformOrigin: `${spark.x}px ${spark.y}px` }}
              d={`M${spark.x} ${spark.y - spark.s} L${spark.x + spark.s * 0.22} ${spark.y - spark.s * 0.22} L${spark.x + spark.s} ${spark.y} L${spark.x + spark.s * 0.22} ${spark.y + spark.s * 0.22} L${spark.x} ${spark.y + spark.s} L${spark.x - spark.s * 0.22} ${spark.y + spark.s * 0.22} L${spark.x - spark.s} ${spark.y} L${spark.x - spark.s * 0.22} ${spark.y - spark.s * 0.22} Z`}
              fill='#ffffff'
            />
          ))
        : null}
    </svg>
  );
}
