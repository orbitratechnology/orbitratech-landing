'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import { useRef } from 'react';

import { GooglePlayBadge } from '@/components/ui/google-play-badge';
import type { GooglePlayListing } from '@/lib/app-stores';
import { GEMFORT_SCREENS } from '@/lib/gemfort-content';
import { FacetedGem } from './FacetedGem';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const FRONT = GEMFORT_SCREENS[0];
const BACK = GEMFORT_SCREENS[1];

export function GemfortHero({ play }: { play: GooglePlayListing }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Entrance: copy rises in order; the stage settles from depth. The copy
        // moves with transform only, so the server-rendered text paints at once
        // and never waits on JavaScript (keeps LCP fast).
        gsap.from('[data-hero-line]', {
          y: 20,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.09,
        });
        gsap.from('[data-hero-gem]', {
          scale: 0.6,
          rotate: -25,
          opacity: 0,
          duration: 1.4,
          ease: 'expo.out',
        });
        gsap.from('[data-hero-screen]', {
          y: 80,
          opacity: 0,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.15,
          delay: 0.2,
        });

        // Parallax: the stage separates into layers as the hero scrolls away.
        const scroll = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('[data-depth="1"]', { yPercent: -12, ease: 'none', scrollTrigger: scroll });
        gsap.to('[data-depth="2"]', { yPercent: -28, ease: 'none', scrollTrigger: scroll });
        gsap.to('[data-depth="3"]', { yPercent: 18, rotate: 12, ease: 'none', scrollTrigger: scroll });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby='gemfort-title'
      className='relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28'>
      {/* Jewel light, as on the store graphics. */}
      <div className='gf-glow gf-drift -top-32 -left-24 size-[34rem] bg-[var(--gf-sapphire-glow)]' aria-hidden />
      <div className='gf-glow gf-drift-slow top-40 -right-40 size-[30rem] bg-[var(--gf-ruby-glow)] opacity-70' aria-hidden />
      <div className='gf-glow gf-drift bottom-[-12rem] left-1/3 size-[28rem] bg-[var(--gf-emerald-glow)] opacity-60' aria-hidden />
      <div
        className='pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(oklch(100%_0_0)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]'
        aria-hidden
      />

      <div className='container relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10'>
        <div className='max-w-2xl'>
          <p data-hero-line className='gf-eyebrow-chip'>
            <Image src='/platforms/google-play.png' alt='' width={16} height={16} className='size-4' />
            Now on Google Play
          </p>
          <h1
            id='gemfort-title'
            data-hero-line
            className='mt-7 font-[family-name:var(--font-display)] text-[clamp(3rem,1.8rem+5vw,5.75rem)] font-bold leading-[0.98] tracking-[-0.035em]'>
            <span className='gf-sapphire-text block w-fit pb-1'>GemFort.</span>
            <span className='gf-metal-text block'>The home of gem trading.</span>
          </h1>
          <p data-hero-line className='mt-7 max-w-xl text-[length:var(--text-xl)] leading-relaxed text-[var(--gf-ink-muted)]'>
            The gem trade app for gemstone traders and lapidaries. Find verified
            dealers and cutters, and keep every stone, approval, cheque and
            payment in one clear record.
          </p>
          <div data-hero-line className='mt-9 flex flex-col gap-3 sm:flex-row sm:items-center'>
            <GooglePlayBadge href={play.downloadUrl} appName='GemFort' size='lg' className='self-start' />
            <a href='#features' className='btn-cta btn-cta-lg gf-btn-ghost group self-start'>
              See it in action
              <ArrowDown className='size-4 transition-transform duration-[var(--dur-base)] motion-safe:group-hover:translate-y-0.5' aria-hidden />
            </a>
          </div>
          <ul data-hero-line className='mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--gf-ink-subtle)]'>
            <li>Free download</li>
            <li>Android, iPhone coming soon</li>
            <li>For adults 18+</li>
            <li className='inline-flex items-center gap-1.5'>
              <ShieldCheck className='size-4 text-[var(--gf-sapphire)]' aria-hidden />
              Made in Sri Lanka by Orbitra Tech
            </li>
          </ul>
        </div>

        {/* The stage: a cut sapphire with the app floating in front of it. */}
        <div className='relative mx-auto aspect-[4/5] w-full max-w-[34rem]' aria-hidden='true'>
          <div data-depth='3' className='absolute inset-[6%_4%_auto_auto] w-[78%]'>
            <div data-hero-gem>
              <FacetedGem id='hero-gem' className='gf-gem-spin w-full opacity-90 drop-shadow-[0_0_60px_oklch(55%_0.24_264_/_0.6)]' />
            </div>
          </div>
          <div data-depth='1' className='absolute top-[12%] left-0 w-[52%]'>
            <div data-hero-screen className='gf-float-delay'>
              <Image
                src={BACK.srcSmall}
                alt=''
                width={540}
                height={960}
                sizes='(min-width: 640px) 18rem, 52vw'
                className='gf-screen -rotate-6 opacity-80'
              />
            </div>
          </div>
          <div data-depth='2' className='absolute right-[4%] bottom-0 w-[58%]'>
            <div data-hero-screen className='gf-float'>
              <Image
                src={FRONT.srcSmall}
                alt=''
                width={540}
                height={960}
                sizes='(min-width: 640px) 20rem, 58vw'
                loading='eager'
                className='gf-screen rotate-3'
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
