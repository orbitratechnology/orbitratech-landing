import {
  ArrowDown,
  ArrowRight,
  Check,
  Globe,
  MessageCircle,
  Table2,
  Target,
  Telescope,
  type LucideIcon,
} from 'lucide-react';

import { SITE_URL } from '@/lib/constants';
import { MISSION, STORY, STORY_VIDEO, VISION } from '@/lib/home-content';
import { ScrollReveal } from './motion/ScrollReveal';
import { SectionHeader } from './SectionHeader';
import { SpaceBody } from './space/SpaceBody';
import { StoryVideo } from './StoryVideo';

const BEFORE_ICONS: LucideIcon[] = [MessageCircle, Table2, Globe];

const videoJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: STORY_VIDEO.name,
  description: STORY_VIDEO.description,
  thumbnailUrl: `${SITE_URL}${STORY_VIDEO.poster}`,
  contentUrl: `${SITE_URL}${STORY_VIDEO.mp4}`,
  uploadDate: STORY_VIDEO.uploadDate,
  duration: `PT${STORY_VIDEO.durationSeconds}S`,
  transcript: STORY_VIDEO.captions.join(' '),
  publisher: { '@id': `${SITE_URL}/#organization` },
};

const STATEMENTS = [
  { label: 'Our mission', text: MISSION, Icon: Target },
  { label: 'Our vision', text: VISION, Icon: Telescope },
] as const;

export default function Story() {
  return (
    <section id='story' className='deferred-section deferred-section--tall ink-band relative scroll-mt-28 overflow-hidden py-20 md:py-28'>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
      />
      {/* Behind the film's top corner: the one part of this band with no text. */}
      <SpaceBody body='moon' shift={90} spin={14} className='top-6 -right-14 w-40 opacity-80 md:w-56 lg:-right-16' />
      <div className='container relative mx-auto max-w-6xl px-6'>
        <div className='grid items-center gap-10 lg:grid-cols-2 lg:gap-14'>
          <SectionHeader
            onInk
            align='start'
            eyebrow={STORY.eyebrow}
            title={STORY.title}
            lead={STORY.intro}
            className='mb-0 md:mb-0'
          />
          <ScrollReveal delay={0.08}>
            <StoryVideo />
          </ScrollReveal>
        </div>

        <ScrollReveal className='mt-14 grid gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-stretch md:gap-5'>
          <div className='rounded-2xl border border-[var(--color-rule-ink)] bg-[oklch(100%_0_0_/_0.04)] p-6 md:p-7'>
            <h3 className='text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-on-ink-muted)]'>
              {STORY.beforeLabel}
            </h3>
            <ul className='story-before mt-5 flex flex-col gap-3'>
              {STORY.before.map((item, index) => {
                const Icon = BEFORE_ICONS[index];
                return (
                  <li
                    key={item.title}
                    className='flex gap-3.5 rounded-xl border border-dashed border-[var(--color-rule-ink)] bg-[oklch(100%_0_0_/_0.03)] p-4'>
                    <span className='flex size-9 shrink-0 items-center justify-center rounded-lg bg-[oklch(100%_0_0_/_0.08)] text-[var(--color-on-ink-muted)]'>
                      <Icon className='size-[1.125rem]' aria-hidden />
                    </span>
                    <span className='min-w-0'>
                      <span className='block font-[family-name:var(--font-display)] font-semibold text-[var(--color-on-ink)]'>
                        {item.title}
                      </span>
                      <span className='mt-0.5 block text-[length:var(--text-sm)] leading-relaxed text-[var(--color-on-ink-muted)]'>
                        {item.body}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className='flex items-center justify-center' aria-hidden>
            <span className='flex size-11 items-center justify-center rounded-full bg-[var(--color-accent-bright)] text-[var(--color-ink-band)]'>
              <ArrowDown className='size-5 md:hidden' />
              <ArrowRight className='hidden size-5 md:block' />
            </span>
          </div>

          <div className='rounded-2xl border border-[oklch(76%_0.13_235_/_0.45)] bg-[oklch(76%_0.13_235_/_0.1)] p-6 md:p-7'>
            <h3 className='text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-accent-bright)]'>
              {STORY.afterLabel}
            </h3>
            <ul className='mt-5 flex flex-col gap-3'>
              {STORY.after.map((item) => (
                <li
                  key={item.title}
                  className='flex gap-3.5 rounded-xl border border-[var(--color-rule-ink)] bg-[oklch(100%_0_0_/_0.07)] p-4'>
                  <span className='flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent-bright)] text-[var(--color-ink-band)]'>
                    <Check className='size-[1.125rem]' aria-hidden />
                  </span>
                  <span className='min-w-0'>
                    <span className='block font-[family-name:var(--font-display)] font-semibold text-[var(--color-on-ink)]'>
                      {item.title}
                    </span>
                    <span className='mt-0.5 block text-[length:var(--text-sm)] leading-relaxed text-[var(--color-on-ink-muted)]'>
                      {item.body}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        <div className='mt-6 grid gap-4 md:grid-cols-2 md:gap-5'>
          {STATEMENTS.map(({ label, text, Icon }, index) => (
            <ScrollReveal key={label} delay={index * 0.08} className='h-full'>
              <figure className='flex h-full flex-col rounded-2xl border border-[var(--color-rule-ink)] bg-[oklch(100%_0_0_/_0.04)] p-6 md:p-8'>
                <figcaption className='flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-accent-bright)]'>
                  <Icon className='size-4' aria-hidden />
                  {label}
                </figcaption>
                <blockquote className='mt-4 font-[family-name:var(--font-display)] text-[length:var(--text-xl)] font-semibold leading-snug tracking-tight text-[var(--color-on-ink)]'>
                  {text}
                </blockquote>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
