'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

import {
  acceptAnalytics,
  clearClarityCookies,
  getConsent,
  loadClarityOnInteraction,
  onOpenConsentSettings,
  rejectAnalytics,
  subscribeToConsent,
} from '@/lib/analytics-consent';

export default function CookieConsent() {
  // `undefined` on the server and during hydration, when the choice is unknown.
  const consent = useSyncExternalStore(subscribeToConsent, getConsent, () => undefined);
  const [reopened, setReopened] = useState(false);
  const bannerRef = useRef<HTMLElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (consent === undefined) return;
    if (consent === 'granted') return loadClarityOnInteraction();
    // Also removes cookies set before this site asked for consent.
    clearClarityCookies();
  }, [consent]);

  useEffect(
    () =>
      onOpenConsentSettings(() => {
        openerRef.current = document.activeElement as HTMLElement | null;
        setReopened(true);
      }),
    [],
  );

  // Move focus only when the visitor asked for the banner, never on arrival.
  useEffect(() => {
    if (reopened) bannerRef.current?.focus();
  }, [reopened]);

  const choose = (save: () => void) => {
    save();
    setReopened(false);
    openerRef.current?.focus();
    openerRef.current = null;
  };

  if (consent === undefined || (consent !== null && !reopened)) return null;

  return (
    <section
      ref={bannerRef}
      tabIndex={-1}
      aria-labelledby='cookie-consent-title'
      className='cookie-consent'>
      <div className='min-w-0'>
        <h2
          id='cookie-consent-title'
          className='font-[family-name:var(--font-display)] text-[length:var(--text-base)] font-bold text-[var(--color-ink)]'>
          Can we use analytics cookies?
        </h2>
        <p className='mt-1 text-[length:var(--text-sm)] leading-relaxed text-[var(--color-ink-muted)]'>
          Microsoft Clarity records clicks, scrolling and pages visited, so we can improve this
          site. It runs only if you accept.{' '}
          {consent && `You chose to ${consent === 'granted' ? 'accept' : 'reject'} it. `}
          <Link
            href='/privacy-policy#cookies'
            className='font-semibold text-[var(--color-accent-strong)] underline underline-offset-4'>
            Privacy policy
          </Link>
        </p>
      </div>
      {/* Same style on both, so neither answer is pushed. */}
      <div className='cookie-consent__actions grid grid-cols-2 gap-3'>
        <button type='button' className='btn-cta btn-outline' onClick={() => choose(rejectAnalytics)}>
          Reject
        </button>
        <button type='button' className='btn-cta btn-outline' onClick={() => choose(acceptAnalytics)}>
          Accept
        </button>
      </div>
    </section>
  );
}
