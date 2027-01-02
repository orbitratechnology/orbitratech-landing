import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';
import { ScrollReveal } from './motion/ScrollReveal';

type SectionHeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Set on ink bands so the text uses the on-ink colours. */
  onInk?: boolean;
  align?: 'center' | 'start';
  id?: string;
  className?: string;
};

/** Eyebrow, H2, and lead paragraph used at the top of every homepage section. */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  onInk = false,
  align = 'center',
  id,
  className,
}: SectionHeaderProps) {
  return (
    <ScrollReveal
      className={cn(
        'mb-12 max-w-2xl md:mb-14',
        align === 'center' && 'mx-auto text-center',
        className,
      )}>
      {eyebrow ? (
        <p className={cn('section-eyebrow mb-3', onInk && 'section-eyebrow--ink')}>{eyebrow}</p>
      ) : null}
      <h2
        id={id}
        className={cn(
          'font-[family-name:var(--font-display)] text-[length:var(--text-3xl)] font-bold tracking-tight md:text-[length:var(--text-display-s)] md:leading-[1.12]',
          onInk ? 'text-[var(--color-on-ink)]' : 'text-[var(--color-ink)]',
        )}>
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            'mt-4 text-[length:var(--text-lg)] leading-relaxed',
            onInk ? 'text-[var(--color-on-ink-muted)]' : 'text-[var(--color-ink-muted)]',
          )}>
          {lead}
        </p>
      ) : null}
    </ScrollReveal>
  );
}
