import Link from 'next/link';
import { ArrowRight, FileCheck2, Hammer, MessageCircle, Rocket, type LucideIcon } from 'lucide-react';

import {
  HOW_IT_WORKS_STEPS,
  PRICING_COST_FACTORS,
  PRICING_FACTORS_INTRO,
  SECTION_COPY,
} from '@/lib/home-content';
import { cn } from '@/lib/utils';
import { ScrollReveal } from './motion/ScrollReveal';
import { SectionHeader } from './SectionHeader';
import { SpaceBody } from './space/SpaceBody';

const STEP_ICONS: LucideIcon[] = [MessageCircle, FileCheck2, Hammer, Rocket];

// The step at which the price stops moving.
const PRICE_FIXED_STEP = 1;

/**
 * The numbered path from first message to launch. The connecting line fills
 * and each marker lights up as the list scrolls through the viewport
 * (`.timeline` in app/home.css); without that it is simply a finished list.
 */
export function Timeline({
  steps,
  priceFixedStep = PRICE_FIXED_STEP,
  className,
}: {
  steps: readonly { title: string; body: string }[];
  /** Index of the step that carries the "price is fixed" chip, or null for none. */
  priceFixedStep?: number | null;
  className?: string;
}) {
  return (
    <ol className={cn('timeline', className)}>
      {steps.map((step, index) => {
        const Icon = STEP_ICONS[index % STEP_ICONS.length];
        return (
          <li key={step.title} className='timeline-step'>
            <span className='timeline-node' aria-hidden>
              <Icon className='size-5' />
            </span>
            <div className='min-w-0 rounded-2xl border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-5 shadow-[0_1px_2px_var(--color-shadow-soft)] md:p-6'>
              <div className='flex flex-wrap items-center gap-x-3 gap-y-1.5'>
                <span className='text-sm font-semibold text-[var(--color-accent)]'>
                  Step {index + 1}
                </span>
                {index === priceFixedStep ? (
                  <span className='rounded-full bg-[var(--color-accent-muted)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-accent-strong)]'>
                    Your price is fixed here
                  </span>
                ) : null}
              </div>
              <h3 className='mt-1.5 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--color-ink)]'>
                {step.title}
              </h3>
              <p className='mt-2 text-[length:var(--text-sm)] leading-relaxed text-[var(--color-ink-muted)] md:text-[length:var(--text-base)]'>
                {step.body}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function HowItWorks() {
  return (
    <section
      id='pricing'
      className='deferred-section relative scroll-mt-28 border-t border-[var(--color-rule)] bg-[var(--color-paper-2)] py-20 md:py-28'>
      <SpaceBody body='moon' shift={120} spin={-12} className='top-10 right-[4%] w-28 opacity-70 md:w-40' />
      <div className='container relative mx-auto max-w-6xl px-6'>
        <SectionHeader {...SECTION_COPY.pricing} />

        <div className='grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12'>
          <div id='process' className='scroll-mt-28'>
            <Timeline steps={HOW_IT_WORKS_STEPS} />
          </div>

          <ScrollReveal className='lg:sticky lg:top-28 lg:self-start'>
            <aside className='rounded-2xl border border-[var(--color-rule)] bg-[var(--color-paper)] p-6 shadow-[0_1px_2px_var(--color-shadow-soft),0_16px_44px_var(--color-shadow)] md:p-8'>
              <h3 className='font-[family-name:var(--font-display)] text-xl font-bold text-[var(--color-ink)]'>
                What affects the price
              </h3>
              <p className='mt-2 text-[length:var(--text-sm)] leading-relaxed text-[var(--color-ink-muted)]'>
                {PRICING_FACTORS_INTRO}
              </p>
              <ul className='mt-5 flex flex-col gap-2.5'>
                {PRICING_COST_FACTORS.map((factor) => (
                  <li
                    key={factor}
                    className='flex gap-3 text-[length:var(--text-sm)] leading-relaxed text-[var(--color-ink)]'>
                    <span
                      className='mt-2 size-1.5 shrink-0 rounded-full bg-[var(--color-accent)]'
                      aria-hidden
                    />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
              <div className='mt-6 border-t border-[var(--color-rule)] pt-6'>
                <p className='text-[length:var(--text-sm)] leading-relaxed text-[var(--color-ink-muted)]'>
                  Want a ballpark before a call? A short description of the project is enough for
                  an indicative range.
                </p>
                <Link href='#contact' className='btn-cta btn-cta-lg btn-cta-fluid btn-brand group mt-4 gap-2'>
                  Ask for a price range
                  <ArrowRight
                    className='h-4 w-4 transition-transform duration-[var(--dur-base)] motion-safe:group-hover:translate-x-0.5'
                    aria-hidden
                  />
                </Link>
              </div>
            </aside>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
