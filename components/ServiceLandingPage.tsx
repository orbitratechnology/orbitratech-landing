import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, CircleAlert, MapPin } from 'lucide-react';
import { CLIENT_PROJECT_BY_ID } from '@/lib/client-projects';
import { RESPONSE_TIME, SITE_URL, WHATSAPP_URL } from '@/lib/constants';
import { LANDING_PRODUCTS, PRODUCT_STATUS_NOTES } from '@/lib/landing-data';
import {
  INTERNATIONAL_FAQ,
  SERVICE_AREA_NOTE,
  SERVICE_PAGES,
  SERVICE_PAGE_BY_NAME,
  type ServicePageData,
} from '@/lib/service-pages';
import { ProjectCard } from '@/components/ClientWork';
import { Timeline } from '@/components/HowItWorks';
import { ServiceScene } from '@/components/illustrations/ServiceScenes';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { SpaceBody } from '@/components/space/SpaceBody';
import { SpaceTheme } from '@/components/space/SpaceTheme';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { SERVICES } from '@/lib/services-data';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

const H2_CLASS =
  'font-[family-name:var(--font-display)] text-[length:var(--text-3xl)] font-bold tracking-tight text-[var(--color-ink)]';

export default function ServiceLandingPage({ page }: { page: ServicePageData }) {
  const pageUrl = `${SITE_URL}/${page.slug}`;
  const faqs = [...page.faqs, INTERNATIONAL_FAQ];
  const evidenceProjects = (page.evidence?.clientProjectIds ?? []).map(
    (id) => CLIENT_PROJECT_BY_ID[id],
  );
  const evidenceProducts = LANDING_PRODUCTS.filter((product) =>
    page.evidence?.productIds?.includes(product.id),
  );
  const otherServices = SERVICE_PAGES.filter((other) => other.slug !== page.slug);
  const contactHref = `/?service=${page.slug.replace(/-sri-lanka$/, '')}#contact`;
  // The homepage service that links here carries the matching illustration.
  const sceneId = SERVICES.find((service) => SERVICE_PAGE_BY_NAME[service.name] === page)?.id;
  const processSteps = page.process.map((step) => ({ title: step.title, body: step.description }));

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.name,
    serviceType: page.name,
    description: page.description,
    url: pageUrl,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: [{ '@type': 'Country', name: 'Sri Lanka' }, 'Worldwide (remote)'],
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: page.name, item: pageUrl },
    ],
  };
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <SpaceTheme>
      <Nav />
      <main id='content' tabIndex={-1} className='min-w-0 outline-none'>
        {[serviceJsonLd, breadcrumbJsonLd, faqJsonLd].map((schema) => (
          <script
            key={schema['@type']}
            type='application/ld+json'
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        <section className='hero-intro hero-stage relative overflow-hidden pt-28 pb-24 md:pt-36 md:pb-36'>
          <div className='hero-horizon' aria-hidden />
          <div className='container relative mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14'>
            <div className='hero-copy min-w-0'>
              <nav aria-label='Breadcrumb' className='hero-eyebrow mb-6 text-sm text-[var(--color-ink-muted)]'>
                <ol className='flex flex-wrap items-center gap-2'>
                  <li><Link href='/' className='hover:text-[var(--color-accent)]'>Home</Link></li>
                  <li aria-hidden='true'>/</li>
                  <li aria-current='page'>{page.name}</li>
                </ol>
              </nav>
              <p className='hero-eyebrow mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--color-accent)]'>
                Orbitra Tech · Beruwala, Sri Lanka · Remote worldwide
              </p>
              <h1 className='hero-title font-[family-name:var(--font-display)] text-[length:var(--text-display-s)] font-bold leading-[1.1] tracking-tight text-[var(--color-ink)] md:text-[length:var(--text-display)] md:leading-[1.08]'>
                {page.title}
              </h1>
              <p className='hero-lead mt-6 text-[length:var(--text-xl)] leading-relaxed text-[var(--color-ink-muted)]'>
                {page.summary}
              </p>
              <p className='hero-lead mt-4 leading-relaxed text-[var(--color-ink-muted)]'>
                {page.intro}
              </p>
              <div className='hero-cta mt-8 flex flex-col gap-3 sm:flex-row'>
                <Link href={contactHref} className='btn-cta btn-cta-lg btn-brand group gap-2'>
                  Discuss your project
                  <ArrowRight className='h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5' aria-hidden />
                </Link>
                <Link href='#pricing' className='btn-cta btn-cta-lg btn-outline'>
                  How pricing works
                </Link>
              </div>
              <p className='hero-trust mt-4 text-sm text-[var(--color-ink-subtle)]'>
                No commitment needed. {RESPONSE_TIME}
              </p>
            </div>
            {sceneId ? (
              <div className='hero-visual hero-orbit scene-host rounded-2xl border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-3 shadow-[0_1px_2px_var(--color-shadow-soft),0_20px_50px_var(--color-shadow)]'>
                <ServiceScene id={sceneId} />
              </div>
            ) : null}
          </div>
        </section>

        <section className='relative overflow-hidden py-16 md:py-24'>
          <SpaceBody body='moon' shift={110} spin={12} className='top-6 -right-10 w-32 opacity-75 md:w-44' />
          <div className='container relative mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr]'>
            <ScrollReveal>
              <p className='section-eyebrow mb-3'>Who this is for</p>
              <h2 className={H2_CLASS}>{page.audience.buyers}</h2>
              <p className='mt-4 leading-relaxed text-[var(--color-ink-muted)]'>
                If any of these sound familiar, this service is a good place to start.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <ul className='grid gap-4 sm:grid-cols-2'>
                {page.audience.problems.map((problem) => (
                  <li
                    key={problem}
                    className='flex gap-3 rounded-2xl border border-dashed border-[var(--il-tint-3)] bg-[var(--color-paper-2)] p-5 leading-relaxed text-[var(--color-ink)]'>
                    <CircleAlert className='mt-1 size-[1.125rem] shrink-0 text-[var(--color-ink-subtle)]' aria-hidden />
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </section>

        <section className='border-t border-[var(--color-rule)] bg-[var(--color-paper-2)] py-16 md:py-24'>
          <div className='container mx-auto max-w-6xl px-6'>
            <ScrollReveal className='max-w-2xl'>
              <p className='section-eyebrow mb-3'>What the work can include</p>
              <h2 className={H2_CLASS}>A scope shaped around your business</h2>
            </ScrollReveal>
            <ScrollReveal staggerChildren className='mt-10 grid gap-5 md:grid-cols-3'>
              {page.deliverables.map((item, index) => (
                <article
                  key={item.title}
                  className='rounded-2xl border border-[var(--color-rule)] bg-[var(--color-paper)] p-6 transition-shadow duration-[var(--dur-base)] hover:shadow-[0_18px_44px_var(--color-shadow)]'>
                  <span className='mb-4 flex size-10 items-center justify-center rounded-xl bg-[var(--color-accent)] font-[family-name:var(--font-display)] text-sm font-bold text-[var(--color-paper-2)]'>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className='font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-ink)]'>{item.title}</h3>
                  <p className='mt-3 leading-relaxed text-[var(--color-ink-muted)]'>{item.description}</p>
                </article>
              ))}
            </ScrollReveal>
          </div>
        </section>

        <section className='border-t border-[var(--color-rule)] py-16 md:py-24'>
          <div className='container mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr]'>
            <ScrollReveal>
              <p className='section-eyebrow mb-3'>How we work</p>
              <h2 className={H2_CLASS}>From the real problem to a useful first release</h2>
              <p className='mt-4 leading-relaxed text-[var(--color-ink-muted)]'>
                You work directly with Orbitra&rsquo;s founders, with a clear
                scope and a fixed price agreed before work starts.
              </p>
            </ScrollReveal>
            <Timeline steps={processSteps} priceFixedStep={null} />
          </div>
        </section>

        <section id='pricing' className='relative scroll-mt-28 overflow-hidden border-t border-[var(--color-rule)] bg-[var(--color-paper-2)] py-16 md:py-24'>
          <SpaceBody body='ringed' shift={100} spin={-8} className='-bottom-10 -left-28 w-72 opacity-80 md:w-96' />
          <div className='container relative mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr]'>
            <ScrollReveal>
              <p className='section-eyebrow mb-3'>Pricing</p>
              <h2 className={H2_CLASS}>A fixed price for a written scope</h2>
              <p className='mt-4 leading-relaxed text-[var(--color-ink-muted)]'>
                After a free first conversation, you get a written scope with a
                fixed price and milestones. Nothing is billed by the hour, and
                changes are agreed with you before they are made. A short
                description is enough for an indicative range.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <div className='rounded-2xl border border-[var(--color-rule)] bg-[var(--color-paper)] p-6 shadow-[0_1px_2px_var(--color-shadow-soft),0_16px_44px_var(--color-shadow)] md:p-8'>
                <h3 className='font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-ink)]'>
                  What affects the price
                </h3>
                <ul className='mt-5 grid gap-3 sm:grid-cols-2'>
                  {page.costFactors.map((factor) => (
                    <li key={factor} className='flex gap-3 leading-relaxed text-[var(--color-ink-muted)]'>
                      <Check className='mt-1 size-4 shrink-0 text-[var(--color-accent)]' aria-hidden />
                      <span>{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {page.evidence ? (
          <section className='border-t border-[var(--color-rule)] py-16 md:py-24'>
            <div className='container mx-auto max-w-6xl px-6'>
              <ScrollReveal className='max-w-2xl'>
                <p className='section-eyebrow mb-3'>Proof of work</p>
                <h2 className={H2_CLASS}>What we have built</h2>
                <p className='mt-4 leading-relaxed text-[var(--color-ink-muted)]'>
                  {page.evidence.body}
                </p>
              </ScrollReveal>
              {evidenceProjects.length > 0 ? (
                <div
                  className={`mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 ${evidenceProjects.length % 3 === 0 ? 'lg:grid-cols-3' : ''}`}>
                  {evidenceProjects.map((project) => (
                    <ScrollReveal key={project.id} className='h-full'>
                      <ProjectCard project={project} />
                    </ScrollReveal>
                  ))}
                </div>
              ) : null}
              {evidenceProducts.length > 0 ? (
                <div className='mt-5 grid grid-cols-1 gap-5 md:grid-cols-2'>
                  {evidenceProducts.map((product) => (
                    <Link
                      key={product.id}
                      href={product.href}
                      className='group flex flex-col rounded-2xl border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-6 transition-[border-color,box-shadow] duration-[var(--dur-base)] hover:border-[var(--color-accent)]/40 hover:shadow-[0_12px_32px_var(--color-shadow-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]'>
                      <div className='flex items-center gap-4'>
                        <div className='flex size-14 shrink-0 items-center justify-center rounded-xl border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-2'>
                          <Image src={product.imageUrl} alt='' width={56} height={56} className='size-full object-contain' />
                        </div>
                        <div className='min-w-0 flex-1'>
                          <p className='font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-ink)]'>
                            {product.title}
                          </p>
                          <p className='text-xs font-semibold text-[var(--color-accent-strong)]'>
                            Orbitra product · {product.status}
                          </p>
                        </div>
                        <ArrowUpRight className='size-5 shrink-0 text-[var(--color-ink-subtle)] transition-colors group-hover:text-[var(--color-accent)]' aria-hidden />
                      </div>
                      <p className='mt-4 leading-relaxed text-[var(--color-ink)]'>{product.demonstrates}</p>
                      <p className='mt-3 text-sm leading-relaxed text-[var(--color-ink-subtle)]'>
                        {PRODUCT_STATUS_NOTES[product.status]}
                      </p>
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        <section className='border-t border-[var(--color-rule)] bg-[var(--color-paper-2)] py-16 md:py-24'>
          <div className='container mx-auto max-w-4xl px-6'>
            <p className='section-eyebrow mb-3'>Common questions</p>
            <h2 className={H2_CLASS}>
              About {page.name.toLowerCase()} with Orbitra
            </h2>
            <dl className='mt-8 divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)]'>
              {faqs.map((faq) => (
                <div key={faq.question} className='py-6'>
                  <dt className='font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-ink)]'>{faq.question}</dt>
                  <dd className='mt-2 leading-relaxed text-[var(--color-ink-muted)]'>{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className='ink-band relative overflow-hidden py-16 md:py-24'>
          <SpaceBody body='orbitra' shift={120} spin={10} className='-top-10 -right-48 w-[22rem] opacity-90 md:w-[30rem]' />
          <div className='container relative mx-auto max-w-4xl px-6 text-center'>
            <h2 className='font-[family-name:var(--font-display)] text-[length:var(--text-3xl)] font-bold tracking-tight text-[var(--color-on-ink)]'>
              Tell us what you are trying to fix
            </h2>
            <p className='mx-auto mt-4 max-w-2xl text-[length:var(--text-lg)] leading-relaxed text-[var(--color-on-ink-muted)]'>
              Share the business problem and what you have tried so far. There
              is no commitment, and you do not need a technical brief.
            </p>
            <div className='mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row'>
              <Link href={contactHref} className='btn-cta btn-cta-lg btn-cta-fluid btn-cta-fluid-sm btn-brand group gap-2'>
                Discuss your project
                <ArrowRight className='h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5' aria-hidden />
              </Link>
              <a
                href={WHATSAPP_URL}
                target='_blank'
                rel='noopener noreferrer'
                className='btn-cta btn-cta-lg btn-cta-fluid btn-cta-fluid-sm btn-outline gap-2.5'>
                <WhatsAppIcon className='h-5 w-5 text-[var(--color-whatsapp-strong)]' aria-hidden />
                Ask a quick question
              </a>
            </div>
            <p className='mx-auto mt-8 flex max-w-2xl items-start justify-center gap-2.5 text-left text-[length:var(--text-sm)] leading-relaxed text-[var(--color-on-ink-muted)] sm:text-center'>
              <MapPin className='mt-0.5 size-4 shrink-0 text-[var(--color-accent-bright)]' aria-hidden />
              <span>{SERVICE_AREA_NOTE}</span>
            </p>
          </div>
        </section>

        <section className='py-12 md:py-16'>
          <div className='container mx-auto max-w-4xl px-6'>
            <nav aria-label='Other services'>
              <p className='section-eyebrow mb-4'>Other services</p>
              <ul className='grid gap-3 sm:grid-cols-3'>
                {otherServices.map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={`/${other.slug}`}
                      className='group flex h-full items-center justify-between gap-3 rounded-xl border border-[var(--color-rule)] bg-[var(--color-paper-2)] px-4 py-3 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)]/40 hover:text-[var(--color-accent-strong)]'>
                      {other.linkLabel}
                      <ArrowRight className='size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-0.5' aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>
      </main>
      <Footer />
    </SpaceTheme>
  );
}
