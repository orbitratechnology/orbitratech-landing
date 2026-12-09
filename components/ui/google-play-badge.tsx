import Image from 'next/image';

import { cn } from '@/lib/utils';

/**
 * A "Get it on Google Play" download button in the store's familiar badge
 * shape: the Play logo beside two lines of text on a dark pill.
 */
export function GooglePlayBadge({
  href,
  appName,
  className,
  size = 'default',
}: {
  href: string;
  appName: string;
  className?: string;
  size?: 'default' | 'lg';
}) {
  return (
    <a
      href={href}
      target='_blank'
      rel='noopener'
      className={cn(
        'inline-flex items-center gap-3 rounded-xl bg-[#0b0b0f] text-white ring-1 ring-white/15 transition-[transform,background-color] duration-[var(--dur-base)] hover:-translate-y-0.5 hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] motion-reduce:hover:translate-y-0',
        size === 'lg' ? 'min-h-14 px-5 py-2.5' : 'min-h-12 px-4 py-2',
        className,
      )}>
      <Image
        src='/platforms/google-play.png'
        alt=''
        width={32}
        height={32}
        className={size === 'lg' ? 'size-8' : 'size-7'}
      />
      <span className='flex flex-col items-start leading-none'>
        <span className='text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-white/80'>
          Get it on
        </span>
        <span
          className={cn(
            'mt-1 font-[family-name:var(--font-display)] font-semibold tracking-tight',
            size === 'lg' ? 'text-xl' : 'text-lg',
          )}>
          Google Play
        </span>
      </span>
      {/* The accessible name starts with the visible text (WCAG 2.5.3). */}
      <span className='sr-only'>, download {appName} (opens in a new tab)</span>
    </a>
  );
}
