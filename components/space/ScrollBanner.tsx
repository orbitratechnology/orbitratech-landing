import { cn } from '@/lib/utils';

/**
 * A line of very large outlined words that slides sideways as the page
 * scrolls past it (`.scroll-banner` in app/space.css). It repeats what the
 * sections around it already say, so it is hidden from assistive tech.
 */
export function ScrollBanner({
  words,
  reverse = false,
  className,
}: {
  words: readonly string[];
  reverse?: boolean;
  className?: string;
}) {
  // Enough repeats to stay wider than any screen while it slides.
  const line = Array.from({ length: 4 }, () => words).flat();
  return (
    <div className={cn('scroll-banner', reverse && 'scroll-banner--reverse', className)} aria-hidden>
      <div className='scroll-banner__track'>
        {line.map((word, index) => (
          <span key={index} className='scroll-banner__word'>
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}
