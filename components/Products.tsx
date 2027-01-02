import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import { GEMFORT_SCREENS } from '@/lib/gemfort-content';
import { SECTION_COPY } from '@/lib/home-content';
import {
  LANDING_PRODUCTS,
  PRODUCT_STATUS_NOTES,
  type LandingProduct,
} from '@/lib/landing-data';
import { ScrollReveal } from './motion/ScrollReveal';
import { SectionHeader } from './SectionHeader';
import { GooglePlayBadge } from './ui/google-play-badge';

// The released product leads; the others follow in their listed order.
const RELEASED = LANDING_PRODUCTS.find((product) => product.googlePlay);
const OTHERS = LANDING_PRODUCTS.filter((product) => product !== RELEASED);

// Store graphics shown beside the released product.
const RELEASED_SCREENS = GEMFORT_SCREENS.slice(0, 3);

function StatusChip({ product }: { product: LandingProduct }) {
  const live = product.status === 'Available';
  return (
    <span
      className={
        live
          ? 'inline-flex items-center gap-1.5 rounded-full bg-[var(--color-whatsapp-muted)] px-3 py-1 text-xs font-semibold text-[var(--color-whatsapp-strong)]'
          : 'inline-flex rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent-muted)] px-3 py-1 text-xs font-semibold text-[var(--color-accent-strong)]'
      }>
      {live ? <span className='size-1.5 rounded-full bg-current' aria-hidden /> : null}
      {product.status}
    </span>
  );
}

function ProductLogo({ product, size }: { product: LandingProduct; size: number }) {
  return (
    <Image
      src={product.imageUrl}
      alt={product.imageAlt}
      width={size}
      height={size}
      sizes={`${size}px`}
      className='shrink-0 rounded-2xl border border-[var(--color-rule)] bg-[var(--color-paper-2)] object-contain'
      style={{ width: size, height: size }}
    />
  );
}

function Demonstrates({ product }: { product: LandingProduct }) {
  return (
    <div className='rounded-xl bg-[var(--color-paper-3)] p-4'>
      <p className='text-xs font-bold uppercase tracking-[0.1em] text-[var(--color-accent)]'>
        What it shows we can build
      </p>
      <p className='mt-1.5 text-[length:var(--text-sm)] leading-relaxed text-[var(--color-ink)]'>
        {product.demonstrates}
      </p>
    </div>
  );
}

function ProductLinks({ product }: { product: LandingProduct }) {
  const { legal } = product;
  return (
    <div className='flex flex-wrap items-center gap-x-5 gap-y-2'>
      <Link href={product.href} className='btn-link'>
        Explore {product.title}
        <ArrowUpRight className='h-4 w-4' aria-hidden />
      </Link>
      {legal?.privacyPolicyUrl ? (
        <Link
          href={legal.privacyPolicyUrl}
          className='text-xs font-semibold text-[var(--color-ink-subtle)] underline-offset-4 hover:text-[var(--color-accent)] hover:underline'>
          Privacy policy
        </Link>
      ) : null}
      {legal?.termsUrl ? (
        <Link
          href={legal.termsUrl}
          className='text-xs font-semibold text-[var(--color-ink-subtle)] underline-offset-4 hover:text-[var(--color-accent)] hover:underline'>
          Terms
        </Link>
      ) : null}
    </div>
  );
}

function StatusNote({ product }: { product: LandingProduct }) {
  return (
    <p className='text-xs leading-relaxed text-[var(--color-ink-subtle)]'>
      <span className='font-semibold text-[var(--color-ink-muted)]'>{product.status}:</span>{' '}
      {PRODUCT_STATUS_NOTES[product.status]}
    </p>
  );
}

export default function Products() {
  return (
    <section
      id='products'
      className='deferred-section relative scroll-mt-28 border-t border-[var(--color-rule)] py-20 md:py-28'>
      <div className='container mx-auto max-w-6xl px-6'>
        <SectionHeader {...SECTION_COPY.products} />

        {RELEASED ? (
          <ScrollReveal>
            <article className='grid overflow-hidden rounded-2xl border border-[var(--color-rule)] bg-[var(--color-paper-2)] shadow-[0_1px_2px_var(--color-shadow-soft),0_16px_44px_var(--color-shadow)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]'>
              <div className='flex min-w-0 flex-col gap-5 p-6 md:p-9'>
                <div className='flex items-center justify-between gap-4'>
                  <ProductLogo product={RELEASED} size={64} />
                  <StatusChip product={RELEASED} />
                </div>
                <div>
                  <h3 className='font-[family-name:var(--font-display)] text-[length:var(--text-2xl)] font-bold text-[var(--color-ink)]'>
                    {RELEASED.title}
                  </h3>
                  <p className='mt-3 leading-relaxed text-[var(--color-ink-muted)]'>
                    {RELEASED.description}
                  </p>
                </div>
                <Demonstrates product={RELEASED} />
                <div className='mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-1'>
                  {RELEASED.googlePlay ? (
                    <GooglePlayBadge
                      href={RELEASED.googlePlay.downloadUrl}
                      appName={RELEASED.title}
                    />
                  ) : null}
                  <ProductLinks product={RELEASED} />
                </div>
              </div>
              <div className='product-screens relative aspect-[4/3] overflow-hidden bg-[oklch(13.5%_0.012_265)] lg:aspect-auto lg:min-h-[26rem]'>
                {RELEASED_SCREENS.map((screen, index) => (
                  <Image
                    key={screen.src}
                    src={screen.srcSmall}
                    alt={screen.alt}
                    width={540}
                    height={960}
                    sizes='(min-width: 1024px) 240px, 45vw'
                    className='product-screen'
                    data-slot={index}
                  />
                ))}
              </div>
            </article>
          </ScrollReveal>
        ) : null}

        <div className='mt-6 grid gap-6 lg:grid-cols-3'>
          {OTHERS.map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 0.08} className='h-full'>
              <article className='flex h-full min-w-0 flex-col gap-4 rounded-2xl border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-6 shadow-[0_1px_2px_var(--color-shadow-soft)] transition-shadow duration-[var(--dur-base)] hover:shadow-[0_18px_44px_var(--color-shadow)]'>
                <div className='flex items-center justify-between gap-4'>
                  <ProductLogo product={product} size={56} />
                  <StatusChip product={product} />
                </div>
                <div>
                  <h3 className='font-[family-name:var(--font-display)] text-xl font-bold text-[var(--color-ink)]'>
                    {product.title}
                  </h3>
                  <p className='mt-2 text-[length:var(--text-sm)] leading-relaxed text-[var(--color-ink-muted)]'>
                    {product.description}
                  </p>
                </div>
                <Demonstrates product={product} />
                <div className='mt-auto flex flex-col gap-3'>
                  <StatusNote product={product} />
                  <ProductLinks product={product} />
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
