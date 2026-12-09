'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpenCheck, Handshake, NotebookPen, Search, type LucideIcon } from 'lucide-react';
import { useRef } from 'react';

import type { ProductJourneyStep } from '@/lib/product-data';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ICONS: LucideIcon[] = [Search, BookOpenCheck, NotebookPen, Handshake];

/** The deal's path as a route that draws itself with the scroll. */
export function StoneJourney({ steps }: { steps: ProductJourneyStep[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom 55%', scrub: 0.6 },
        });
        tl.fromTo('[data-route]', { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 1 }, 0);
        tl.fromTo('[data-route-v]', { scaleY: 0 }, { scaleY: 1, ease: 'none', duration: 1 }, 0);
        // Only the icon dims before its stop is reached; the step text stays at
        // full opacity so it is always readable (and passes contrast checks).
        tl.from(
          '[data-stop-icon]',
          { opacity: 0.25, scale: 0.85, stagger: 0.25, duration: 0.3, ease: 'power2.out' },
          0,
        );
        tl.from('[data-stop]', { y: 16, stagger: 0.25, duration: 0.3, ease: 'power2.out' }, 0);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className='relative'>
      <div
        data-route
        className='absolute top-8 right-[12.5%] left-[12.5%] hidden h-0.5 origin-left bg-gradient-to-r from-[var(--gf-sapphire)] via-[var(--gf-emerald)] to-[var(--gf-ruby)] md:block'
        aria-hidden
      />
      <div
        data-route-v
        className='absolute top-8 bottom-8 left-8 w-0.5 origin-top bg-gradient-to-b from-[var(--gf-sapphire)] via-[var(--gf-emerald)] to-[var(--gf-ruby)] md:hidden'
        aria-hidden
      />
      <ol className='relative grid gap-10 md:grid-cols-4 md:gap-6'>
        {steps.map((step, index) => {
          const Icon = ICONS[index % ICONS.length];
          return (
            <li
              key={step.title}
              data-stop
              className='relative grid grid-cols-[4rem_minmax(0,1fr)] gap-5 md:grid-cols-1 md:justify-items-center md:text-center'>
              <span
                data-stop-icon
                className='relative z-10 flex size-16 items-center justify-center rounded-2xl border border-[var(--gf-line-strong)] bg-[var(--gf-surface)] text-[var(--gf-steel)] shadow-[0_0_40px_-8px_var(--gf-sapphire-glow)]'>
                <Icon className='size-7' aria-hidden />
              </span>
              <div className='pt-2 md:pt-0'>
                <p className='text-sm font-semibold text-[var(--gf-sapphire)]'>Step {index + 1}</p>
                <h3 className='mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--gf-ink)]'>
                  {step.title}
                </h3>
                <p className='mt-2 text-[length:var(--text-base)] leading-relaxed text-[var(--gf-ink-muted)] md:max-w-[15rem]'>
                  {step.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
