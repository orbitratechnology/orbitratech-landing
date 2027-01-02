import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

import { ServiceScene } from '@/components/illustrations/ServiceScenes';
import { SECTION_COPY } from '@/lib/home-content';
import { SERVICE_PAGE_BY_NAME } from '@/lib/service-pages';
import { SERVICES } from '@/lib/services-data';
import { ScrollReveal } from './motion/ScrollReveal';
import { SectionHeader } from './SectionHeader';
import { SpaceBody } from './space/SpaceBody';

const IN_SRI_LANKA = / in Sri Lanka$/;

export default function Services() {
  return (
    <section
      id='services'
      className='deferred-section deferred-section--tall relative scroll-mt-28 border-t border-[var(--color-rule)] py-20 md:py-28'>
      <SpaceBody body='ringed' shift={110} spin={6} className='top-6 -right-24 w-72 opacity-90 md:w-[26rem] lg:-right-16' />
      <div className='container relative mx-auto max-w-6xl px-6'>
        <SectionHeader {...SECTION_COPY.services} />

        <div className='grid gap-6 md:grid-cols-2'>
          {SERVICES.map((service, index) => {
            const page = SERVICE_PAGE_BY_NAME[service.name];
            return (
              <ScrollReveal key={service.id} delay={(index % 2) * 0.08} className='h-full'>
                <article className='scene-host service-card group flex h-full min-w-0 flex-col rounded-2xl border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-3 shadow-[0_1px_2px_var(--color-shadow-soft)] transition-shadow duration-[var(--dur-base)] hover:shadow-[0_18px_44px_var(--color-shadow)]'>
                  <ServiceScene id={service.id} />
                  <div className='flex flex-1 flex-col px-3 pt-6 pb-4 md:px-5'>
                    <p className='font-[family-name:var(--font-display)] text-[length:var(--text-sm)] font-semibold text-[var(--color-accent)]'>
                      {String(index + 1).padStart(2, '0')} · {service.tagline}
                    </p>
                    <h3 className='mt-2 font-[family-name:var(--font-display)] text-[length:var(--text-2xl)] font-bold leading-tight tracking-tight text-[var(--color-ink)]'>
                      {service.name}
                    </h3>
                    <p className='mt-3 leading-relaxed text-[var(--color-ink-muted)]'>
                      {service.description}
                    </p>
                    <ul className='mt-5 flex flex-1 flex-col gap-2.5'>
                      {service.details.map((detail) => (
                        <li
                          key={detail}
                          className='flex gap-2.5 text-[length:var(--text-sm)] leading-relaxed text-[var(--color-ink-muted)]'>
                          <Check
                            className='mt-0.5 size-4 shrink-0 text-[var(--color-accent)]'
                            aria-hidden
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href={`/${page.slug}`} className='btn-link mt-6 w-fit'>
                      {/* Below 1024px the link stays on one line: "in Sri Lanka" is
                          kept for screen readers and search, but not shown. */}
                      <span>
                        {page.linkLabel.replace(IN_SRI_LANKA, '')}
                        <span className='max-lg:sr-only'> in Sri Lanka</span>
                      </span>
                      <ArrowRight className='h-4 w-4 shrink-0' aria-hidden />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
