'use client'

import { useEffect } from 'react'

import { CONTACT_EMAIL, WHATSAPP_URL } from '@/lib/constants'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className='flex min-h-dvh flex-col items-center justify-center px-6 text-center'>
      <p className='text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]'>
        Page error
      </p>
      <h1 className='mt-3 font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--color-ink)]'>
        This page could not be displayed
      </h1>
      <p className='mt-4 max-w-md text-[var(--color-ink-muted)]'>
        An error in the page itself stopped it from displaying. Loading it again often fixes
        this. If it fails a second time, tell us which page you were on and we will fix it.
      </p>
      {error.digest ? (
        <p className='mt-3 text-sm text-[var(--color-ink-subtle)]'>
          Error reference: <code className='font-semibold'>{error.digest}</code>
        </p>
      ) : null}
      <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
        <button type='button' onClick={reset} className='btn-cta btn-cta-lg btn-brand'>
          Load the page again
        </button>
        <a href={WHATSAPP_URL} target='_blank' rel='noopener noreferrer' className='btn-cta btn-cta-lg btn-outline'>
          Tell us on WhatsApp
          <span className='sr-only'>(opens in a new tab)</span>
        </a>
      </div>
      <p className='mt-4 text-sm text-[var(--color-ink-subtle)]'>
        Or email{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className='font-semibold text-[var(--color-accent-strong)] underline underline-offset-4'>
          {CONTACT_EMAIL}
        </a>
      </p>
    </main>
  )
}
