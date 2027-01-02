import Image from 'next/image';
import {
  Bell,
  CreditCard,
  Database,
  Package,
  Smartphone,
  Users,
  type LucideIcon,
} from 'lucide-react';

import { PAYMENT_LOGOS, TECHNOLOGY_LOGOS, type BrandLogo } from '@/lib/brand-logos';
import {
  SECTION_COPY,
  STACK_INPUTS,
  STACK_OUTPUTS,
  STACK_PAYMENTS_NOTE,
  STACK_TOOLS_NOTE,
} from '@/lib/home-content';
import { cn } from '@/lib/utils';
import { ScrollReveal } from './motion/ScrollReveal';
import { SectionHeader } from './SectionHeader';

const INPUT_ICONS: LucideIcon[] = [Smartphone, Users, Package];
const OUTPUT_ICONS: LucideIcon[] = [CreditCard, Database, Bell];

function Node({
  title,
  body,
  Icon,
  align,
}: {
  title: string;
  body: string;
  Icon: LucideIcon;
  align: 'start' | 'end';
}) {
  return (
    <li
      className={cn(
        'flex min-w-0 items-center gap-3.5 rounded-xl border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-4 shadow-[0_1px_2px_var(--color-shadow-soft)]',
        align === 'end' && 'md:flex-row-reverse md:text-right',
      )}>
      <span className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent-muted)] text-[var(--color-accent-strong)]'>
        <Icon className='size-5' aria-hidden />
      </span>
      <span className='min-w-0'>
        <span className='block font-[family-name:var(--font-display)] font-semibold text-[var(--color-ink)]'>
          {title}
        </span>
        <span className='block text-[length:var(--text-sm)] text-[var(--color-ink-muted)]'>
          {body}
        </span>
      </span>
    </li>
  );
}

/** Three lines meeting at one point; flipped for the output side. */
function Connector({ flip = false }: { flip?: boolean }) {
  return (
    <div className='flex justify-center md:block' aria-hidden>
      <span className='block h-8 w-px border-l-2 border-dashed border-[var(--il-tint-3)] md:hidden' />
      <svg
        className={cn('hidden h-full w-16 lg:w-24 md:block', flip && '-scale-x-100')}
        viewBox='0 0 100 100'
        preserveAspectRatio='none'>
        {[15.5, 50, 84.5].map((y) => (
          <path
            key={y}
            d={`M0 ${y}C55 ${y} 45 50 100 50`}
            fill='none'
            stroke='var(--il-tint-3)'
            strokeWidth='2'
            strokeDasharray='2 6'
            strokeLinecap='round'
            vectorEffect='non-scaling-stroke'
          />
        ))}
      </svg>
    </div>
  );
}

function LogoGroup({ title, note, logos }: { title: string; note: string; logos: BrandLogo[] }) {
  return (
    <div>
      <h3 className='font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-ink)]'>
        {title}
      </h3>
      <p className='mt-1.5 max-w-2xl text-[length:var(--text-sm)] leading-relaxed text-[var(--color-ink-muted)]'>
        {note}
      </p>
      <ul className='logo-grid mt-5'>
        {logos.map((logo) => {
          const isRaster = /\.(png|webp)$/.test(logo.src);
          return (
            <li key={logo.id} className='logo-tile' title={logo.caption ?? logo.name}>
              {isRaster ? (
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={120}
                  height={48}
                  className='max-h-8 w-auto rounded-md object-contain'
                  data-opaque={logo.opaque ? '' : undefined}
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={logo.src}
                  alt={logo.name}
                  className='max-h-7 w-auto max-w-[6.5rem] object-contain'
                  loading='lazy'
                  decoding='async'
                />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Stack() {
  return (
    <section
      id='stack'
      className='deferred-section relative scroll-mt-28 border-t border-[var(--color-rule)] py-20 md:py-28'>
      <div className='container mx-auto max-w-6xl px-6'>
        <SectionHeader {...SECTION_COPY.stack} />

        <ScrollReveal>
          <div className='mx-auto grid max-w-4xl items-stretch md:grid-cols-[minmax(0,1fr)_auto_auto_auto_minmax(0,1fr)]'>
            <ul className='grid gap-3 md:gap-4' aria-label='Who uses it'>
              {STACK_INPUTS.map((node, index) => (
                <Node key={node.title} {...node} Icon={INPUT_ICONS[index]} align='start' />
              ))}
            </ul>
            <Connector />
            <div className='flex items-center justify-center'>
              <div className='flex w-full flex-col items-center gap-3 rounded-2xl border border-[var(--color-accent)]/25 bg-[var(--color-paper-2)] px-6 py-6 text-center shadow-[0_16px_44px_var(--color-shadow-accent-soft)] md:w-48'>
                <Image
                  src='/brand/orbitra-mark.webp'
                  alt=''
                  width={56}
                  height={56}
                  className='size-14'
                />
                <p className='font-[family-name:var(--font-display)] font-semibold leading-snug text-[var(--color-ink)]'>
                  Your digital product
                </p>
                <p className='text-xs font-medium whitespace-nowrap text-[var(--color-ink-subtle)]'>
                  Website · App · Store
                </p>
              </div>
            </div>
            <Connector flip />
            <ul className='grid gap-3 md:gap-4' aria-label='What it connects to'>
              {STACK_OUTPUTS.map((node, index) => (
                <Node key={node.title} {...node} Icon={OUTPUT_ICONS[index]} align='end' />
              ))}
            </ul>
          </div>
        </ScrollReveal>

        <div className='mt-14 grid gap-10 border-t border-[var(--color-rule)] pt-12 md:mt-16'>
          <ScrollReveal>
            <LogoGroup title='Tools we build with' note={STACK_TOOLS_NOTE} logos={TECHNOLOGY_LOGOS} />
          </ScrollReveal>
          <ScrollReveal>
            <LogoGroup title='Payments we integrate' note={STACK_PAYMENTS_NOTE} logos={PAYMENT_LOGOS} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
