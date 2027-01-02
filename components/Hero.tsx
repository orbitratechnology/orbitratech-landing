import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import Link from 'next/link';

import { CLIENT_PROJECTS } from '@/lib/client-projects';
import { RESPONSE_TIME, SITE_NAME, WHATSAPP_URL } from '@/lib/constants';
import { HERO, HERO_TRUST_POINTS } from '@/lib/home-content';
import { OrbitScene } from './illustrations/OrbitScene';
import { WhatsAppIcon } from './ui/whatsapp-icon';

export default function Hero() {
  return (
    <section className='hero-intro hero-stage relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-14 md:pt-36 md:pb-16'>
      <div className='container relative mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12'>
        <div className='hero-copy min-w-0 text-center lg:text-left'>
          <h1>
            <span className='hero-eyebrow mb-4 block text-sm font-semibold uppercase tracking-wide text-[var(--color-accent)]'>
              {HERO.eyebrow}
            </span>
            <span className='sr-only'>: </span>
            <span className='hero-title block font-[family-name:var(--font-display)] text-[length:var(--text-display)] font-bold leading-[1.08] tracking-tight text-[var(--color-ink)]'>
              {HERO.headline[0]}{' '}
              <span className='text-[var(--color-accent)]'>{HERO.headline[1]}</span>
            </span>
          </h1>

          <p className='hero-lead mx-auto mt-6 max-w-xl text-[length:var(--text-lg)] leading-relaxed text-[var(--color-ink-muted)] lg:mx-0'>
            <strong className='font-semibold text-[var(--color-ink)]'>{SITE_NAME}</strong>{' '}
            {HERO.lead}
          </p>

          <div className='hero-cta mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start'>
            <Link
              href='#contact'
              className='btn-cta btn-cta-lg btn-cta-fluid btn-cta-fluid-sm btn-brand group gap-2'>
              Discuss your project
              <ArrowRight
                className='h-4 w-4 transition-transform duration-[var(--dur-base)] motion-safe:group-hover:translate-x-0.5'
                aria-hidden
              />
            </Link>
            <a
              href={WHATSAPP_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='btn-cta btn-cta-lg btn-cta-fluid btn-cta-fluid-sm btn-outline group gap-2.5'>
              <WhatsAppIcon className='h-5 w-5 text-[var(--color-whatsapp-strong)]' aria-hidden />
              Ask a quick question
            </a>
          </div>

          <p className='hero-trust mt-4 text-sm text-[var(--color-ink-subtle)]'>
            No commitment needed. {RESPONSE_TIME}
          </p>

          <ul className='hero-trust mx-auto mt-7 flex w-fit flex-col gap-2.5 text-left lg:mx-0'>
            {HERO_TRUST_POINTS.map((point) => (
              <li
                key={point}
                className='flex min-w-0 items-start gap-2.5 text-sm text-[var(--color-ink-muted)] md:text-[length:var(--text-sm)]'>
                <Check className='mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]' aria-hidden />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className='hero-visual hero-orbit mx-auto w-full max-w-[22rem] sm:max-w-md lg:max-w-none'>
          <OrbitScene />
        </div>
      </div>

      <div className='hero-work container relative mx-auto mt-12 max-w-6xl px-6 md:mt-20'>
        <div className='flex flex-col items-center gap-x-8 gap-y-1 pt-6 lg:flex-row lg:items-baseline'>
          <p className='shrink-0 text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-ink-subtle)]'>
            Recent client work
          </p>
          <ul className='flex flex-wrap justify-center gap-x-6 lg:justify-start'>
            {CLIENT_PROJECTS.map((project) => (
              <li
                key={project.id}
                className='font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--color-ink-muted)]'>
                {project.url ? (
                  <a href={project.url} target='_blank' rel='noopener noreferrer' className='hero-work-link'>
                    {project.name}
                    <ArrowUpRight className='size-3.5 shrink-0' aria-hidden />
                    <span className='sr-only'>(opens in a new tab)</span>
                  </a>
                ) : (
                  // No public site to link to (see the card in the work section).
                  <span className='hero-work-link'>{project.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
