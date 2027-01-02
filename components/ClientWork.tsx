import { ArrowUpRight } from 'lucide-react';

import { CAPABILITIES, CLIENT_PROJECTS, type ClientProject } from '@/lib/client-projects';
import { SECTION_COPY } from '@/lib/home-content';
import { cn } from '@/lib/utils';
import { ScrollReveal } from './motion/ScrollReveal';
import { SectionHeader } from './SectionHeader';
import { Iphone } from './ui/iphone';
import { Safari } from './ui/safari';

// The first two projects lead the section; the rest follow as compact cards.
const FEATURED_COUNT = 2;

function ProjectMedia({ project, compact }: { project: ClientProject; compact?: boolean }) {
  const { image } = project;

  return (
    <div
      role='img'
      aria-label={image.alt}
      className={cn(
        'project-media relative overflow-hidden bg-[var(--color-surface-tint)]',
        compact
          ? 'flex aspect-[16/10] items-center px-[7%] sm:aspect-auto sm:px-5 sm:py-5'
          : 'aspect-[16/10] px-[6%] pt-[7%]',
      )}>
      {image.device === 'desktop' ? (
        <Safari
          url={project.displayUrl}
          imageSrc={image.src}
          className='w-full drop-shadow-[0_12px_28px_var(--color-shadow)] transition-transform duration-[var(--dur-slow)] ease-[var(--ease-out)] motion-safe:group-hover:-translate-y-1'
        />
      ) : (
        <Iphone
          src={image.src}
          className='mx-auto block w-[30%] drop-shadow-[0_12px_28px_var(--color-shadow)] transition-transform duration-[var(--dur-slow)] ease-[var(--ease-out)] motion-safe:group-hover:-translate-y-1'
        />
      )}
    </div>
  );
}

function ProjectLink({ project }: { project: ClientProject }) {
  if (!project.url) {
    return (
      <p className='text-sm text-[var(--color-ink-subtle)]'>Private platform. No public link.</p>
    );
  }
  return (
    <a href={project.url} target='_blank' rel='noopener noreferrer' className='btn-link max-w-full'>
      <span className='truncate'>
        {project.status ? 'Preview' : 'Visit'} {project.displayUrl}
      </span>
      <ArrowUpRight className='h-4 w-4 shrink-0' aria-hidden />
      <span className='sr-only'>(opens in a new tab)</span>
    </a>
  );
}

function ProjectMeta({ project }: { project: ClientProject }) {
  return (
    <div className='flex flex-wrap items-center justify-between gap-x-4 gap-y-2'>
      <p className='text-xs font-bold uppercase tracking-[0.1em] text-[var(--color-accent)]'>
        {project.sector}
        {project.location ? ` · ${project.location}` : null}
      </p>
      {project.status ? (
        <span className='rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent-muted)] px-3 py-1 text-xs font-semibold text-[var(--color-accent-strong)]'>
          {project.status}
        </span>
      ) : null}
    </div>
  );
}

const CARD_CLASS =
  'group h-full min-w-0 overflow-hidden rounded-2xl border border-[var(--color-rule)] bg-[var(--color-paper-2)] shadow-[0_1px_2px_var(--color-shadow-soft)] transition-shadow duration-[var(--dur-base)] hover:shadow-[0_18px_44px_var(--color-shadow)]';

export function ProjectCard({
  project,
  compact = false,
}: {
  project: ClientProject;
  /** A row: media beside the text from 640px up. */
  compact?: boolean;
}) {
  if (compact) {
    return (
      <article className={cn(CARD_CLASS, 'grid sm:grid-cols-[17rem_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)]')}>
        <ProjectMedia project={project} compact />
        <div className='flex min-w-0 flex-col p-5 md:p-6'>
          <ProjectMeta project={project} />
          <h3 className='mt-2.5 font-[family-name:var(--font-display)] text-xl font-bold leading-snug text-[var(--color-ink)]'>
            {project.name}
          </h3>
          <p className='mt-1 text-[length:var(--text-sm)] font-semibold text-[var(--color-ink-muted)]'>
            {project.type}
          </p>
          <p className='mt-2.5 flex-1 text-[length:var(--text-sm)] leading-relaxed text-[var(--color-ink-muted)]'>
            {project.description}
          </p>
          <div className='mt-4'>
            <ProjectLink project={project} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className={cn(CARD_CLASS, 'flex flex-col')}>
      <ProjectMedia project={project} />
      <div className='flex flex-1 flex-col p-6 md:p-7'>
        <ProjectMeta project={project} />
        <h3 className='mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-ink)]'>
          {project.name}
        </h3>
        <p className='mt-1 text-[length:var(--text-sm)] font-semibold text-[var(--color-ink-muted)]'>
          {project.type}
        </p>
        <p className='mt-3 flex-1 leading-relaxed text-[var(--color-ink-muted)]'>
          {project.description}
        </p>
        <ul className='mt-5 flex flex-wrap gap-2'>
          {project.tags.map((tag) => (
            <li
              key={tag}
              className='rounded-full border border-[var(--color-rule)] px-3 py-1 text-xs font-medium text-[var(--color-ink-muted)]'>
              {tag}
            </li>
          ))}
        </ul>
        <div className='mt-6 border-t border-[var(--color-rule)] pt-4'>
          <ProjectLink project={project} />
        </div>
      </div>
    </article>
  );
}

export default function ClientWork() {
  const featured = CLIENT_PROJECTS.slice(0, FEATURED_COUNT);
  const rest = CLIENT_PROJECTS.slice(FEATURED_COUNT);

  return (
    <section
      id='work'
      className='deferred-section relative scroll-mt-28 border-t border-[var(--color-rule)] bg-[var(--color-paper-2)] py-20 md:py-28'>
      <div className='container mx-auto max-w-6xl px-6'>
        <SectionHeader {...SECTION_COPY.work} />

        <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
          {featured.map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 0.08} className='h-full'>
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>

        <div className='mt-6 grid grid-cols-1 gap-6'>
          {rest.map((project) => (
            <ScrollReveal key={project.id}>
              <ProjectCard project={project} compact />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className='mt-10'>
          <div className='grid gap-5 rounded-2xl bg-[var(--color-surface-tint)] p-6 md:p-8 lg:grid-cols-2 lg:items-center lg:gap-10'>
            <p className='text-[length:var(--text-lg)] leading-relaxed text-[var(--color-ink)]'>
              Across different industries, the work is the same: understand what the business
              needs, then deliver a digital experience tailored to it.
            </p>
            <ul className='flex flex-wrap gap-2' aria-label='Capabilities'>
              {CAPABILITIES.map((capability) => (
                <li
                  key={capability}
                  className='rounded-full bg-[var(--color-paper-2)] px-3.5 py-1.5 text-sm font-semibold text-[var(--color-accent-strong)]'>
                  {capability}
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
