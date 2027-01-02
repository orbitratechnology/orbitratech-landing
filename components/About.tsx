import { Globe, Mail, MapPin } from 'lucide-react';
import Image from 'next/image';
import { FaLinkedin, FaXTwitter } from 'react-icons/fa6';

import { ABOUT_FACTS, FOUNDERS as FOUNDER_PROFILES, SECTION_COPY } from '@/lib/home-content';
import { ScrollReveal } from './motion/ScrollReveal';
import { SectionHeader } from './SectionHeader';
import { SpaceBody } from './space/SpaceBody';

const SOCIALS = {
  Bilal: [
    {
      icon: FaLinkedin,
      url: 'https://www.linkedin.com/in/mohamed-suhair-bilal-ahamed-bb5766344/',
      label: 'LinkedIn',
    },
    { icon: Mail, url: 'mailto:bilalibnsuhair@gmail.com', label: 'Email' },
  ],
  Adhham: [
    { icon: FaXTwitter, url: 'https://x.com/AdhhamDev', label: 'X' },
    { icon: FaLinkedin, url: 'https://www.linkedin.com/in/adhham', label: 'LinkedIn' },
    { icon: Mail, url: 'mailto:adhham.dev.mail@gmail.com', label: 'Email' },
    { icon: Globe, url: 'https://adhham.dev', label: 'Website' },
  ],
} as const;

const FOUNDERS = FOUNDER_PROFILES.map((founder) => ({
  ...founder,
  socials: SOCIALS[founder.name],
}));

export default function About() {
  return (
    <section
      id='about'
      className='deferred-section relative scroll-mt-28 border-t border-[var(--color-rule)] bg-[var(--color-paper-2)] py-20 md:py-28'>
      <SpaceBody body='ringed' shift={100} spin={-8} className='top-4 -left-28 w-64 opacity-80 md:w-80' />
      <div className='container relative mx-auto max-w-6xl px-6'>
        <SectionHeader {...SECTION_COPY.about} />

        <div id='founders' className='grid scroll-mt-28 gap-6 md:grid-cols-2'>
          {FOUNDERS.map((founder, i) => (
            <ScrollReveal key={founder.name} delay={i * 0.08} className='h-full'>
              <article className='flex h-full min-w-0 flex-col gap-5 rounded-2xl border border-[var(--color-rule)] bg-[var(--color-paper)] p-6 md:p-8'>
                <div className='flex items-center gap-5'>
                  <Image
                    src={founder.image}
                    alt={`${founder.name}, ${founder.role} of Orbitra Tech`}
                    width={112}
                    height={112}
                    sizes='112px'
                    className='size-24 shrink-0 rounded-full object-cover ring-4 ring-[var(--color-paper-2)] md:size-28'
                  />
                  <div className='min-w-0'>
                    <h3 className='font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-ink)]'>
                      {founder.fullName}
                    </h3>
                    <p className='mt-1 text-sm font-semibold text-[var(--color-accent)]'>
                      {founder.role}
                    </p>
                  </div>
                </div>
                <p className='leading-relaxed text-[var(--color-ink-muted)]'>{founder.bio}</p>
                <div className='rounded-xl bg-[var(--color-surface-tint)] p-4'>
                  <p className='text-xs font-bold uppercase tracking-[0.1em] text-[var(--color-accent)]'>
                    On your project
                  </p>
                  <p className='mt-1.5 text-[length:var(--text-sm)] leading-relaxed text-[var(--color-ink)]'>
                    {founder.onYourProject}
                  </p>
                </div>
                <ul className='mt-auto flex flex-wrap gap-2'>
                  {founder.socials.map((social) => {
                    const Icon = social.icon;
                    return (
                      <li key={social.label}>
                        <a
                          href={social.url}
                          target={social.url.startsWith('mailto:') ? undefined : '_blank'}
                          rel='noopener noreferrer'
                          title={social.label}
                          aria-label={`${founder.name} on ${social.label}`}
                          className='flex size-11 items-center justify-center rounded-full border border-[var(--color-rule)] text-[var(--color-ink-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]'>
                          <Icon className='size-[1.125rem]' aria-hidden />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className='mt-6'>
          {/* Each <div> groups one <dt>/<dd> pair, the only wrapper <dl> allows. */}
          <dl className='grid grid-cols-1 divide-y divide-[var(--color-rule)] overflow-hidden rounded-2xl border border-[var(--color-rule)] bg-[var(--color-paper)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4'>
            {ABOUT_FACTS.map((fact) => (
              <div key={fact.title} className='about-fact flex flex-col px-6 py-6'>
                <dt className='font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[var(--color-accent)]'>
                  {fact.title}
                </dt>
                <dd className='mt-1.5 text-[length:var(--text-sm)] leading-relaxed text-[var(--color-ink-muted)]'>
                  {fact.body}
                </dd>
              </div>
            ))}
          </dl>
        </ScrollReveal>

        <p className='mt-6 flex items-center justify-center gap-2.5 text-[length:var(--text-sm)] font-semibold text-[var(--color-ink-muted)]'>
          <MapPin className='size-4 shrink-0 text-[var(--color-accent)]' aria-hidden />
          Beruwala, Sri Lanka · Remote worldwide
        </p>
      </div>
    </section>
  );
}
