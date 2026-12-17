import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Gem,
  Mail,
  MessageCircle,
  Phone,
  Plus,
  ShieldCheck,
  Users,
  WalletCards,
  type LucideIcon,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import Footer from '@/components/Footer';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { ProductSchema } from '@/components/ProductPage';
import { GooglePlayBadge } from '@/components/ui/google-play-badge';
import { Marquee } from '@/components/ui/marquee';
import {
  ADDRESS_DISPLAY,
  CONTACT_EMAIL,
  createEmailUrl,
  createWhatsAppUrl,
  LEGAL_NAME,
  PHONE_DISPLAY,
  PHONE_E164,
  RESPONSE_TIME,
} from '@/lib/constants';
import { GEM_TYPES, GEMFORT_ROLES } from '@/lib/gemfort-content';
import { PRODUCT_DETAILS, type ProductIcon } from '@/lib/product-data';
import { FacetedGem } from './FacetedGem';
import { GemfortHero } from './GemfortHero';
import { ScreenStory } from './ScreenStory';
import { StoneJourney } from './StoneJourney';

const PILLAR_ICONS: Partial<Record<ProductIcon, LucideIcon>> = {
  users: Users,
  gem: Gem,
  wallet: WalletCards,
  shield: ShieldCheck,
};

const PILLAR_TONES = [
  'var(--gf-sapphire)',
  'var(--gf-emerald)',
  'var(--gf-padparadscha)',
  'var(--gf-ruby)',
];

const NAV = [
  { href: '#features', label: 'Features' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#faq', label: 'Questions' },
  { href: '#support', label: 'Support' },
];

const SUPPORT_EMAIL_URL = createEmailUrl(
  'GemFort support',
  'Hi GemFort team,\n\nMy GemFort account email:\nWhat happened:\n',
);
const SUPPORT_WHATSAPP_URL = createWhatsAppUrl('Hi GemFort team, I need help with the GemFort app.');

const H2 =
  'font-[family-name:var(--font-display)] text-[clamp(2.25rem,1.5rem+2.8vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.03em]';

function GemfortHeader({ downloadUrl }: { downloadUrl: string }) {
  return (
    <header className='fixed inset-x-0 top-0 z-50 border-b border-[var(--gf-line)] bg-[oklch(13.5%_0.012_265_/_0.72)] backdrop-blur-xl'>
      <nav aria-label='GemFort' className='container mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-6'>
        <div className='flex min-w-0 items-center gap-3'>
          <Link href='/gemfort' className='flex items-center gap-2.5' aria-label='GemFort'>
            <Image src='/gemfort-icon.png' alt='' width={36} height={36} className='size-9' loading='eager' />
            <span className='font-[family-name:var(--font-display)] text-lg font-bold tracking-tight'>GemFort</span>
          </Link>
          <span className='hidden text-[var(--gf-line-strong)] sm:inline' aria-hidden>
            /
          </span>
          <Link
            href='/'
            className='hidden text-sm font-semibold text-[var(--gf-ink-subtle)] transition-colors hover:text-[var(--gf-ink)] sm:inline'>
            by Orbitra Tech
          </Link>
        </div>
        <div className='hidden items-center gap-1 md:flex'>
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className='rounded-full px-4 py-2 text-sm font-semibold text-[var(--gf-ink-muted)] transition-colors hover:bg-[oklch(100%_0_0_/_0.06)] hover:text-[var(--gf-ink)]'>
              {item.label}
            </a>
          ))}
        </div>
        <GooglePlayBadge href={downloadUrl} appName='GemFort' className='min-h-10 px-3 py-1.5 [&_img]:size-5 [&_span_span:last-child]:text-sm' />
      </nav>
    </header>
  );
}

/** The GemFort product page, in GemFort's own dark, jewel-lit look. */
export function GemfortLanding() {
  const product = PRODUCT_DETAILS.gemfort;
  const play = product.googlePlay;
  const relatedProducts = Object.values(PRODUCT_DETAILS).filter((item) => item.id !== product.id);

  return (
    <div className='gemfort-theme min-h-dvh overflow-x-clip'>
      <ProductSchema product={product} />
      <GemfortHeader downloadUrl={play.downloadUrl} />

      <main id='content' tabIndex={-1} className='outline-none'>
        <GemfortHero play={play} />

        {/* Coloured stones, passing like stock on a tray. */}
        <section aria-label='Stones traded on GemFort' className='border-y border-[var(--gf-line)] bg-[var(--gf-ground-2)] py-6'>
          <Marquee pauseOnHover className='[--duration:45s] [--marquee-gap:2.5rem]'>
            {GEM_TYPES.map((gem) => (
              <span key={gem.name} className='flex items-center gap-3 text-lg font-semibold whitespace-nowrap text-[var(--gf-steel)]'>
                <span
                  className='size-3.5 rotate-45 rounded-[3px] shadow-[0_0_14px_currentColor]'
                  style={{ backgroundColor: gem.color, color: gem.color }}
                  aria-hidden
                />
                {gem.name}
              </span>
            ))}
          </Marquee>
        </section>

        {/* The promise, and who it is for. */}
        <section aria-labelledby='promise-heading' className='relative py-24 md:py-32'>
          <div className='container mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]'>
            <ScrollReveal className='relative mx-auto w-full max-w-sm'>
              <div className='gf-glow inset-0 bg-[var(--gf-sapphire-glow)] opacity-60' aria-hidden />
              <div className='gf-card relative flex aspect-square items-center justify-center p-12'>
                <Image
                  src={product.imageUrl}
                  alt={product.imageAlt}
                  width={600}
                  height={600}
                  sizes='18rem'
                  className='w-full drop-shadow-[0_24px_40px_oklch(0%_0_0_/_0.6)]'
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className='text-sm font-semibold text-[var(--gf-sapphire)]'>In plain words</p>
              <h2 id='promise-heading' className={`${H2} mt-4 gf-metal-text`}>
                {product.promise.title}
              </h2>
              <p className='mt-6 text-[length:var(--text-lg)] leading-relaxed text-[var(--gf-ink-muted)]'>
                {product.promise.body}
              </p>
              <ul className='mt-8 flex flex-wrap gap-2.5' aria-label='Who GemFort is for'>
                {GEMFORT_ROLES.map((role) => (
                  <li key={role} className='gf-eyebrow-chip'>
                    {role}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </section>

        {/* The app, told through its own screens. */}
        <section id='features' aria-labelledby='features-heading' className='relative scroll-mt-20 border-t border-[var(--gf-line)] py-24 md:py-32'>
          <div className='gf-glow top-1/4 -left-48 size-[30rem] bg-[var(--gf-sapphire-glow)] opacity-40' aria-hidden />
          <div className='container relative mx-auto max-w-7xl px-6'>
            <ScrollReveal className='max-w-3xl'>
              <p className='text-sm font-semibold text-[var(--gf-sapphire)]'>Inside the app</p>
              <h2 id='features-heading' className={`${H2} mt-4 gf-metal-text`}>
                Everything around a deal, in your pocket
              </h2>
            </ScrollReveal>
            <div className='mt-10 lg:mt-0'>
              <ScreenStory />
            </div>
          </div>
        </section>

        {/* Four pillars. */}
        <section aria-labelledby='pillars-heading' className='relative border-t border-[var(--gf-line)] bg-[var(--gf-ground-2)] py-24 md:py-32'>
          <div className='container mx-auto max-w-7xl px-6'>
            <ScrollReveal className='max-w-3xl'>
              <h2 id='pillars-heading' className={`${H2} gf-metal-text`}>
                {product.pillarsHeading}
              </h2>
            </ScrollReveal>
            <ScrollReveal staggerChildren className='mt-14 grid gap-5 md:grid-cols-2'>
              {product.pillars.map((pillar, index) => {
                const Icon = PILLAR_ICONS[pillar.icon] ?? Gem;
                const tone = PILLAR_TONES[index % PILLAR_TONES.length];
                return (
                  <article key={pillar.title} className='gf-card h-full overflow-hidden p-8 md:p-10'>
                    <div
                      className='gf-glow -top-24 -right-24 size-56 opacity-30'
                      style={{ backgroundColor: tone }}
                      aria-hidden
                    />
                    <span
                      className='relative flex size-12 items-center justify-center rounded-xl border border-[var(--gf-line-strong)] bg-[var(--gf-surface)]'
                      style={{ color: tone }}>
                      <Icon className='size-6' aria-hidden />
                    </span>
                    <h3 className='relative mt-6 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--gf-ink)]'>
                      {pillar.title}
                    </h3>
                    <p className='relative mt-3 text-[length:var(--text-base)] leading-relaxed text-[var(--gf-ink-muted)]'>
                      {pillar.summary}
                    </p>
                    <ul className='relative mt-6 space-y-2.5'>
                      {pillar.details.map((detail) => (
                        <li key={detail} className='flex gap-3 text-sm leading-relaxed text-[var(--gf-ink-subtle)]'>
                          <span className='mt-1.5 size-2 shrink-0 rotate-45 rounded-[2px]' style={{ backgroundColor: tone }} aria-hidden />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </ScrollReveal>
          </div>
        </section>

        {/* The deal's path. */}
        <section id='how-it-works' aria-labelledby='journey-heading' className='relative scroll-mt-20 border-t border-[var(--gf-line)] py-24 md:py-32'>
          <div className='container mx-auto max-w-7xl px-6'>
            <ScrollReveal className='mx-auto max-w-3xl text-center'>
              <p className='text-sm font-semibold text-[var(--gf-sapphire)]'>How it works</p>
              <h2 id='journey-heading' className={`${H2} mt-4 gf-metal-text`}>
                {product.journeyHeading}
              </h2>
            </ScrollReveal>
            <div className='mt-16 md:mt-20'>
              <StoneJourney steps={product.journey} />
            </div>
          </div>
        </section>

        {/* Download. */}
        <section
          id='download'
          aria-labelledby='download-heading'
          className='relative isolate scroll-mt-20 overflow-hidden border-t border-[var(--gf-line)] py-24 md:py-32'>
          <div className='gf-glow gf-drift top-0 left-1/2 size-[40rem] -translate-x-1/2 bg-[var(--gf-sapphire-glow)] opacity-70' aria-hidden />
          <div className='container relative mx-auto max-w-5xl px-6 text-center'>
            <FacetedGem id='download-gem' className='gf-float mx-auto w-40 drop-shadow-[0_0_50px_oklch(55%_0.24_264_/_0.7)] md:w-48' />
            <h2 id='download-heading' className={`${H2} mx-auto mt-10 max-w-3xl gf-metal-text`}>
              {product.closingTitle}
            </h2>
            <p className='mx-auto mt-6 max-w-2xl text-[length:var(--text-lg)] leading-relaxed text-[var(--gf-ink-muted)]'>
              {play.storeDescription}
            </p>
            <div className='mt-10 flex justify-center'>
              <GooglePlayBadge href={play.downloadUrl} appName='GemFort' size='lg' />
            </div>
            <dl className='mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-3 text-left sm:grid-cols-3'>
              {[
                ['Price', 'Free'],
                ['Platform', 'Android, iPhone coming soon'],
                ['Category', play.category],
                ['Who can use it', 'Adults 18+'],
                ['Developer', LEGAL_NAME],
                ['Package', play.packageId],
              ].map(([term, value]) => (
                <div key={term} className='gf-card p-5'>
                  <dt className='text-sm text-[var(--gf-ink-subtle)]'>{term}</dt>
                  <dd className='mt-1 font-semibold break-words text-[var(--gf-ink)]'>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Questions. */}
        <section id='faq' aria-labelledby='faq-heading' className='scroll-mt-20 border-t border-[var(--gf-line)] bg-[var(--gf-ground-2)] py-24 md:py-32'>
          <div className='container mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]'>
            <div>
              <h2 id='faq-heading' className={`${H2} gf-metal-text`}>
                GemFort questions
              </h2>
              <p className='mt-5 text-[length:var(--text-lg)] leading-relaxed text-[var(--gf-ink-muted)]'>
                Something else? Write to us and the GemFort team will reply.
              </p>
              <a href='#support' className='btn-cta btn-cta-lg gf-btn-ghost group mt-8'>
                Get support
                <ArrowRight className='size-4 transition-transform motion-safe:group-hover:translate-x-0.5' aria-hidden />
              </a>
            </div>
            <div className='space-y-3'>
              {product.faqs?.map((item) => (
                <details key={item.question} className='gf-details gf-card group open:border-[oklch(62%_0.2_262_/_0.5)] motion-safe:hover:translate-y-0'>
                  <summary className='flex cursor-pointer list-none items-start justify-between gap-6 p-6 text-[length:var(--text-lg)] font-semibold text-[var(--gf-ink)] md:p-7'>
                    {item.question}
                    <span className='mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-[var(--gf-line-strong)] transition-transform duration-[var(--dur-base)] group-open:rotate-45 group-open:bg-[var(--gf-sapphire-deep)]' aria-hidden>
                      <Plus className='size-4' />
                    </span>
                  </summary>
                  <p className='px-6 pb-6 leading-relaxed text-[var(--gf-ink-muted)] md:px-7 md:pb-7'>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Support: the page App Store and Google Play link to for help. */}
        <section id='support' aria-labelledby='support-heading' className='scroll-mt-20 border-t border-[var(--gf-line)] py-24 md:py-32'>
          <div className='container mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]'>
            <div>
              <h2 id='support-heading' className={`${H2} gf-metal-text`}>
                GemFort support
              </h2>
              <p className='mt-5 text-[length:var(--text-lg)] leading-relaxed text-[var(--gf-ink-muted)]'>
                Help with your account, identity verification, a listing, an offer or a report. Write or call, and a
                person on the GemFort team will reply.
              </p>
              <p className='mt-6 inline-flex items-start gap-2.5 text-[var(--gf-ink-muted)]'>
                <Clock className='mt-0.5 size-5 shrink-0 text-[var(--gf-sapphire)]' aria-hidden />
                {RESPONSE_TIME}
              </p>
            </div>
            <div className='space-y-3'>
              <ul className='grid gap-3 sm:grid-cols-2'>
                {[
                  { href: SUPPORT_EMAIL_URL, icon: Mail, label: 'Email', value: CONTACT_EMAIL },
                  { href: `tel:${PHONE_E164}`, icon: Phone, label: 'Phone', value: PHONE_DISPLAY },
                  { href: SUPPORT_WHATSAPP_URL, icon: MessageCircle, label: 'WhatsApp', value: PHONE_DISPLAY },
                ].map(({ href, icon: Icon, label, value }) => (
                  <li key={label}>
                    <a href={href} className='gf-card group flex h-full items-center gap-4 p-5'>
                      <span className='flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--gf-sapphire-deep)]'>
                        <Icon className='size-5 text-[var(--gf-ink)]' aria-hidden />
                      </span>
                      <span className='min-w-0'>
                        <span className='block text-sm text-[var(--gf-ink-subtle)]'>{label}</span>
                        <span className='block font-semibold break-words text-[var(--gf-ink)]'>{value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className='gf-card p-6 motion-safe:hover:translate-y-0'>
                <h3 className='font-semibold text-[var(--gf-ink)]'>In the app</h3>
                <ul className='mt-3 space-y-2 leading-relaxed text-[var(--gf-ink-muted)]'>
                  <li>Report a listing, business or offer from the ... menu on it. Reports are reviewed within 24 hours.</li>
                  <li>Block a business from the same menu. Blocked businesses are listed in Settings.</li>
                  <li>Delete your account in Settings, Account settings, Delete account.</li>
                </ul>
                {product.legalLinks ? (
                  <ul className='mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm'>
                    {product.legalLinks.map((legalLink) => (
                      <li key={legalLink.href}>
                        <Link
                          href={legalLink.href}
                          className='text-[var(--gf-ink-subtle)] underline decoration-[var(--gf-line-strong)] underline-offset-4 hover:text-[var(--gf-ink)]'>
                          {legalLink.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <address className='px-1 text-sm not-italic leading-relaxed text-[var(--gf-ink-subtle)]'>
                {LEGAL_NAME}, {ADDRESS_DISPLAY}
              </address>
            </div>
          </div>
        </section>

        {/* Built by Orbitra, legal, other products. */}
        <section aria-labelledby='more-heading' className='border-t border-[var(--gf-line)] py-20 md:py-24'>
          <div className='container mx-auto max-w-7xl px-6'>
            <div className='gf-card flex flex-col gap-6 p-8 motion-safe:hover:translate-y-0 md:flex-row md:items-center md:justify-between md:p-10'>
              <div>
                <h2 id='more-heading' className='font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--gf-ink)] md:text-3xl'>
                  GemFort is designed and built by Orbitra Tech
                </h2>
                <p className='mt-2 max-w-2xl text-[var(--gf-ink-muted)]'>
                  An Orbitra product, not a client project. Need an app like this for your own business?
                </p>
              </div>
              <Link href='/#contact' className='btn-cta btn-cta-lg btn-brand shrink-0 self-start md:self-center'>
                Talk to Orbitra
              </Link>
            </div>

            {product.legalLinks ? (
              <ul className='mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm'>
                {product.legalLinks.map((legalLink) => (
                  <li key={legalLink.href}>
                    <Link
                      href={legalLink.href}
                      className='text-[var(--gf-ink-subtle)] underline decoration-[var(--gf-line-strong)] underline-offset-4 hover:text-[var(--gf-ink)]'>
                      {legalLink.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}

            <h3 className='mt-16 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--gf-ink)]'>
              More from Orbitra Tech
            </h3>
            <ul className='mt-6 grid gap-4 md:grid-cols-3'>
              {relatedProducts.map((related) => (
                <li key={related.id}>
                  <Link href={related.path} className='gf-card group flex h-full items-center gap-4 p-5'>
                    <span className='flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5'>
                      <Image src={related.imageUrl} alt='' width={48} height={48} className='size-full object-contain' />
                    </span>
                    <span className='min-w-0 flex-1'>
                      <span className='block font-semibold text-[var(--gf-ink)]'>{related.title}</span>
                      <span className='block text-sm text-[var(--gf-ink-subtle)]'>{related.tagline}</span>
                    </span>
                    <ArrowUpRight className='size-5 shrink-0 text-[var(--gf-ink-subtle)] transition-colors group-hover:text-[var(--gf-sapphire)]' aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
