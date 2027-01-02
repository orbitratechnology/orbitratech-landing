import { Store } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';

import { cn } from '@/lib/utils';

/**
 * Hero illustration: the client's business at the centre, with the four things
 * Orbitra builds in orbit around it. The idea comes from the Orbitra logo (a
 * planet with a satellite).
 *
 * Pure CSS: each satellite sits on a rotating arm and counter-rotates so its
 * card stays upright (styles in app/home.css). The checkbox is a no-JavaScript
 * pause control, because the orbit moves on its own for longer than five
 * seconds (WCAG 2.2.2).
 */

const WebsiteMini = () => (
  <svg viewBox='0 0 120 72' aria-hidden>
    <rect x='1' y='1' width='118' height='70' rx='7' fill='var(--il-paper)' stroke='var(--il-line)' />
    <path d='M1 15h118' stroke='var(--il-line)' />
    <circle cx='9' cy='8' r='2' fill='var(--il-tint-3)' />
    <circle cx='16' cy='8' r='2' fill='var(--il-tint-2)' />
    <circle cx='23' cy='8' r='2' fill='var(--il-tint-2)' />
    <rect x='10' y='25' width='46' height='6' rx='3' fill='var(--color-ink)' />
    <rect x='10' y='35' width='34' height='6' rx='3' fill='var(--color-ink)' />
    <rect x='10' y='47' width='40' height='3' rx='1.5' fill='var(--il-tint-2)' />
    <rect x='10' y='56' width='26' height='9' rx='4.5' fill='var(--color-accent)' />
    <rect x='66' y='23' width='44' height='42' rx='5' fill='var(--il-tint)' />
    <circle cx='98' cy='33' r='4' fill='var(--il-tint-3)' />
    <path d='M66 60l13-14 9 9 7-6 15 13v3H66z' fill='var(--il-tint-2)' />
  </svg>
);

const AppMini = () => (
  <svg viewBox='0 0 120 72' aria-hidden>
    <rect x='41' y='1' width='38' height='70' rx='8' fill='var(--color-ink)' />
    <rect x='44' y='4' width='32' height='64' rx='5.5' fill='var(--il-paper)' />
    <rect x='54' y='6.5' width='12' height='3' rx='1.5' fill='var(--color-ink)' />
    <rect x='48' y='15' width='24' height='15' rx='4' fill='var(--color-accent)' />
    <rect x='51' y='19' width='12' height='2.5' rx='1.25' fill='var(--il-paper)' />
    <rect x='51' y='24' width='8' height='2.5' rx='1.25' fill='var(--il-paper)' opacity='.7' />
    <rect x='48' y='34' width='24' height='8' rx='3' fill='var(--il-tint)' />
    <rect x='48' y='45' width='24' height='8' rx='3' fill='var(--il-tint)' />
    <circle cx='53' cy='62' r='2' fill='var(--color-accent)' />
    <circle cx='60' cy='62' r='2' fill='var(--il-tint-2)' />
    <circle cx='67' cy='62' r='2' fill='var(--il-tint-2)' />
    <rect x='84' y='12' width='34' height='16' rx='5' fill='var(--il-paper)' stroke='var(--il-line)' />
    <circle cx='91' cy='20' r='3' fill='var(--color-success)' />
    <rect x='97' y='17' width='16' height='2.5' rx='1.25' fill='var(--color-ink)' />
    <rect x='97' y='21.5' width='11' height='2' rx='1' fill='var(--il-tint-2)' />
  </svg>
);

const StoreMini = () => (
  <svg viewBox='0 0 120 72' aria-hidden>
    <rect x='4' y='4' width='50' height='64' rx='7' fill='var(--il-paper)' stroke='var(--il-line)' />
    <rect x='9' y='9' width='40' height='30' rx='4' fill='var(--il-tint)' />
    <path d='M29 15l9 8-9 11-9-11z' fill='var(--color-accent)' />
    <path d='M20 23h18l-9 11z' fill='var(--color-accent-strong)' />
    <rect x='9' y='44' width='28' height='4' rx='2' fill='var(--color-ink)' />
    <rect x='9' y='54' width='40' height='9' rx='4.5' fill='var(--color-accent)' />
    <path d='M58 36h10' stroke='var(--il-tint-3)' strokeWidth='1.5' strokeDasharray='2 3' strokeLinecap='round' />
    <rect x='72' y='16' width='44' height='40' rx='7' fill='var(--il-paper)' stroke='var(--il-line)' />
    <rect x='78' y='23' width='22' height='3.5' rx='1.75' fill='var(--color-ink)' />
    <rect x='78' y='31' width='32' height='2.5' rx='1.25' fill='var(--il-tint-2)' />
    <rect x='78' y='37' width='26' height='2.5' rx='1.25' fill='var(--il-tint-2)' />
    <circle cx='84' cy='48' r='4.5' fill='var(--color-success)' />
    <path d='M81.8 48l1.6 1.6 3-3.2' stroke='var(--il-paper)' strokeWidth='1.3' fill='none' strokeLinecap='round' strokeLinejoin='round' />
    <rect x='92' y='46' width='16' height='4' rx='2' fill='var(--color-success)' opacity='.35' />
  </svg>
);

const AutomationMini = () => (
  <svg viewBox='0 0 120 72' aria-hidden>
    <rect x='1' y='1' width='118' height='70' rx='7' fill='var(--il-paper)' stroke='var(--il-line)' />
    <rect x='9' y='9' width='30' height='16' rx='4' fill='var(--il-tint)' />
    <rect x='13' y='13' width='14' height='3' rx='1.5' fill='var(--color-ink)' />
    <rect x='13' y='19' width='9' height='2.5' rx='1.25' fill='var(--il-tint-3)' />
    <rect x='44' y='9' width='30' height='16' rx='4' fill='var(--il-tint)' />
    <rect x='48' y='13' width='14' height='3' rx='1.5' fill='var(--color-ink)' />
    <rect x='48' y='19' width='9' height='2.5' rx='1.25' fill='var(--il-tint-3)' />
    <rect x='79' y='9' width='32' height='16' rx='4' fill='var(--color-accent)' />
    <rect x='83' y='13' width='14' height='3' rx='1.5' fill='var(--il-paper)' />
    <rect x='83' y='19' width='9' height='2.5' rx='1.25' fill='var(--il-paper)' opacity='.7' />
    <rect x='11' y='48' width='7' height='14' rx='2' fill='var(--il-tint-2)' />
    <rect x='22' y='41' width='7' height='21' rx='2' fill='var(--il-tint-3)' />
    <rect x='33' y='45' width='7' height='17' rx='2' fill='var(--il-tint-2)' />
    <rect x='44' y='35' width='7' height='27' rx='2' fill='var(--color-accent)' />
    <circle cx='67' cy='39' r='4' fill='var(--color-success)' />
    <path d='M65 39l1.4 1.4 2.6-2.8' stroke='var(--il-paper)' strokeWidth='1.2' fill='none' strokeLinecap='round' strokeLinejoin='round' />
    <rect x='75' y='37.5' width='34' height='3' rx='1.5' fill='var(--il-tint-2)' />
    <circle cx='67' cy='54' r='4' fill='var(--color-success)' />
    <path d='M65 54l1.4 1.4 2.6-2.8' stroke='var(--il-paper)' strokeWidth='1.2' fill='none' strokeLinecap='round' strokeLinejoin='round' />
    <rect x='75' y='52.5' width='26' height='3' rx='1.5' fill='var(--il-tint-2)' />
  </svg>
);

const SATELLITES: { label: string; phase: number; mini: ReactNode }[] = [
  { label: 'Website', phase: 0.875, mini: <WebsiteMini /> },
  { label: 'Mobile app', phase: 0.125, mini: <AppMini /> },
  { label: 'Online store', phase: 0.375, mini: <StoreMini /> },
  { label: 'Automation', phase: 0.625, mini: <AutomationMini /> },
];

const phaseStyle = (phase: number) => ({ '--phase': phase }) as CSSProperties;

export function OrbitScene({ className }: { className?: string }) {
  return (
    <div className={cn('orbit-wrap', className)}>
      <div
        className='orbit-scene'
        role='img'
        aria-label='Your business at the centre, with a website, a mobile app, an online store, and automation in orbit around it.'>
        <svg className='orbit-rings' viewBox='0 0 400 400' aria-hidden>
          <defs>
            <radialGradient id='orbit-glow'>
              <stop offset='0' stopColor='var(--color-accent)' stopOpacity='.16' />
              <stop offset='1' stopColor='var(--color-accent)' stopOpacity='0' />
            </radialGradient>
          </defs>
          <circle cx='200' cy='200' r='190' fill='url(#orbit-glow)' />
          <circle cx='200' cy='200' r='136' fill='none' stroke='var(--il-tint-3)' strokeDasharray='2 7' strokeLinecap='round' strokeWidth='1.5' />
          <circle cx='200' cy='200' r='84' fill='none' stroke='var(--il-tint-2)' strokeWidth='1.25' />
        </svg>

        {/* Inner ring: the logo's satellite. */}
        <div className='orbit-arm orbit-arm--inner' style={phaseStyle(0.3)}>
          <span className='orbit-dot' />
        </div>
        <div className='orbit-arm orbit-arm--inner' style={phaseStyle(0.8)}>
          <span className='orbit-dot orbit-dot--small' />
        </div>

        {SATELLITES.map((satellite) => (
          <div key={satellite.label} className='orbit-arm' style={phaseStyle(satellite.phase)}>
            <div className='orbit-sat' style={phaseStyle(satellite.phase)}>
              <div className='orbit-card light-surface'>
                {satellite.mini}
                <span className='orbit-card__label'>{satellite.label}</span>
              </div>
            </div>
          </div>
        ))}

        <div className='orbit-core'>
          <Store aria-hidden />
          <span>Your business</span>
        </div>
      </div>

      <label className='orbit-toggle'>
        <input type='checkbox' className='sr-only' aria-label='Pause animation' />
        <span className='orbit-toggle__pause' aria-hidden>
          Pause animation
        </span>
        <span className='orbit-toggle__play' aria-hidden>
          Play animation
        </span>
      </label>
    </div>
  );
}
