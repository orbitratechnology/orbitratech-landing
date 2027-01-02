import type { CSSProperties, ReactNode } from 'react';

import { cn } from '@/lib/utils';

export type ServiceSceneId = 'website' | 'mobile' | 'transform' | 'ecommerce';

/**
 * One hand-built scene per service, drawn in the brand palette. Parts carry
 * `il-rise`, `il-pop`, or `il-draw` and an index (`--i`); app/home.css assembles
 * them in that order as the scene scrolls into view. Without scroll-driven
 * animation support, or with reduced motion, the finished scene simply shows.
 */

const step = (i: number) => ({ '--i': i }) as CSSProperties;

const Check = ({ cx, cy, r = 8 }: { cx: number; cy: number; r?: number }) => (
  <>
    <circle cx={cx} cy={cy} r={r} fill='var(--color-success)' />
    <path
      d={`M${cx - r * 0.42} ${cy}l${r * 0.3} ${r * 0.32} ${r * 0.56}-${r * 0.62}`}
      fill='none'
      stroke='var(--il-paper)'
      strokeWidth={r * 0.22}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </>
);

function WebsiteScene() {
  return (
    <>
      <g className='il-rise' style={step(0)}>
        <rect x='40' y='26' width='320' height='196' rx='14' fill='var(--il-paper)' stroke='var(--il-line)' />
        <path d='M40 54h320' stroke='var(--il-line)' />
        <circle cx='58' cy='40' r='4' fill='var(--il-tint-3)' />
        <circle cx='72' cy='40' r='4' fill='var(--il-tint-2)' />
        <circle cx='86' cy='40' r='4' fill='var(--il-tint-2)' />
        <rect x='112' y='32' width='176' height='16' rx='8' fill='var(--il-tint)' />
        <text x='200' y='43.5' textAnchor='middle' className='il-text il-text--muted' fontSize='8.5'>
          yourbusiness.lk
        </text>
      </g>
      <g className='il-rise' style={step(1)}>
        <rect x='60' y='68' width='12' height='12' rx='4' fill='var(--color-accent)' />
        <rect x='262' y='72' width='22' height='4' rx='2' fill='var(--il-tint-2)' />
        <rect x='290' y='72' width='22' height='4' rx='2' fill='var(--il-tint-2)' />
        <rect x='318' y='72' width='22' height='4' rx='2' fill='var(--il-tint-2)' />
      </g>
      <g className='il-rise' style={step(2)}>
        <rect x='60' y='100' width='132' height='13' rx='6.5' fill='var(--color-ink)' />
        <rect x='60' y='120' width='98' height='13' rx='6.5' fill='var(--color-ink)' />
        <rect x='60' y='146' width='118' height='5' rx='2.5' fill='var(--il-tint-2)' />
        <rect x='60' y='157' width='92' height='5' rx='2.5' fill='var(--il-tint-2)' />
        <rect x='60' y='176' width='78' height='24' rx='12' fill='var(--color-accent)' />
        <rect x='74' y='185.5' width='50' height='5' rx='2.5' fill='var(--il-paper)' />
      </g>
      <g className='il-rise' style={step(3)}>
        <rect x='218' y='94' width='122' height='108' rx='12' fill='var(--il-tint)' />
        <circle cx='310' cy='120' r='10' fill='var(--il-tint-3)' />
        <path d='M218 190l36-40 24 24 18-16 44 40v2a2 2 0 01-2 2H230a12 12 0 01-12-12z' fill='var(--il-tint-2)' />
      </g>
      <g className='il-pop il-float' style={step(5)}>
        <rect x='226' y='168' width='152' height='50' rx='14' fill='var(--il-paper)' stroke='var(--il-line)' className='il-shadow' />
        <Check cx={250} cy={193} r={11} />
        <text x='270' y='190' className='il-text il-text--strong' fontSize='11.5'>
          New enquiry
        </text>
        <text x='270' y='204' className='il-text il-text--muted' fontSize='9'>
          From your website, just now
        </text>
      </g>
    </>
  );
}

function MobileScene() {
  return (
    <>
      <g className='il-rise' style={step(0)}>
        <rect x='146' y='12' width='112' height='226' rx='22' fill='var(--color-ink)' />
        <rect x='152' y='18' width='100' height='214' rx='17' fill='var(--il-paper)' />
        <rect x='184' y='24' width='36' height='9' rx='4.5' fill='var(--color-ink)' />
      </g>
      <g className='il-rise' style={step(1)}>
        <rect x='164' y='46' width='52' height='7' rx='3.5' fill='var(--color-ink)' />
        <rect x='164' y='59' width='34' height='5' rx='2.5' fill='var(--il-tint-2)' />
        <rect x='164' y='74' width='76' height='46' rx='11' fill='var(--color-accent)' />
        <rect x='174' y='86' width='40' height='6' rx='3' fill='var(--il-paper)' />
        <rect x='174' y='98' width='26' height='5' rx='2.5' fill='var(--il-paper)' opacity='.7' />
      </g>
      <g className='il-rise' style={step(2)}>
        {[130, 156, 182].map((y) => (
          <g key={y}>
            <rect x='164' y={y} width='76' height='20' rx='7' fill='var(--il-tint)' />
            <circle cx='175' cy={y + 10} r='4.5' fill='var(--il-tint-3)' />
            <rect x='185' y={y + 7.5} width='38' height='5' rx='2.5' fill='var(--il-tint-2)' />
          </g>
        ))}
        <circle cx='184' cy='218' r='3.5' fill='var(--color-accent)' />
        <circle cx='202' cy='218' r='3.5' fill='var(--il-tint-2)' />
        <circle cx='220' cy='218' r='3.5' fill='var(--il-tint-2)' />
      </g>
      <g className='il-pop il-float' style={step(4)}>
        <rect x='232' y='46' width='152' height='50' rx='14' fill='var(--il-paper)' stroke='var(--il-line)' className='il-shadow' />
        <rect x='244' y='59' width='24' height='24' rx='7' fill='var(--color-accent)' />
        <path d='M256 65a5 5 0 00-5 5v3l-1.5 2.5h13L261 73v-3a5 5 0 00-5-5zm-1.8 12.5a1.8 1.8 0 003.6 0' fill='none' stroke='var(--il-paper)' strokeWidth='1.4' strokeLinecap='round' strokeLinejoin='round' />
        <text x='277' y='68' className='il-text il-text--strong' fontSize='11.5'>
          Order ready
        </text>
        <text x='277' y='82' className='il-text il-text--muted' fontSize='9'>
          Tap to see pickup details
        </text>
      </g>
      <g className='il-rise' style={step(3)}>
        <rect x='20' y='150' width='108' height='32' rx='9' fill='var(--il-badge, var(--color-ink))' />
        <text x='74' y='170.5' textAnchor='middle' className='il-text il-text--badge' fontSize='11.5'>
          App Store
        </text>
        <rect x='20' y='190' width='108' height='32' rx='9' fill='var(--il-badge, var(--color-ink))' />
        <text x='74' y='210.5' textAnchor='middle' className='il-text il-text--badge' fontSize='11.5'>
          Google Play
        </text>
      </g>
      <g className='il-pop' style={step(5)}>
        <rect x='24' y='92' width='100' height='30' rx='15' fill='var(--il-paper)' stroke='var(--il-line)' />
        <circle cx='41' cy='107' r='5' fill='var(--color-success)' />
        <text x='53' y='111' className='il-text il-text--strong' fontSize='10'>
          Works offline
        </text>
      </g>
    </>
  );
}

function AutomationScene() {
  const rows = [62, 83, 104, 125, 146, 167];
  return (
    <>
      <g className='il-rise' style={step(0)}>
        <rect x='20' y='40' width='148' height='150' rx='12' fill='var(--il-paper)' stroke='var(--il-line)' />
        <path d='M20 52a12 12 0 0112-12h124a12 12 0 0112 12v10H20z' fill='var(--il-tint)' />
        {rows.map((y) => (
          <path key={y} d={`M20 ${y}h148`} stroke='var(--il-line)' />
        ))}
        <path d='M68 40v150M118 40v150' stroke='var(--il-line)' />
        <rect x='28' y='69' width='30' height='6' rx='3' fill='var(--il-tint-2)' />
        <rect x='76' y='69' width='24' height='6' rx='3' fill='var(--il-tint-2)' />
        <rect x='126' y='90' width='32' height='6' rx='3' fill='var(--il-tint-2)' />
        <rect x='28' y='111' width='22' height='6' rx='3' fill='var(--il-tint-2)' />
        <rect x='69' y='105' width='48' height='19' fill='var(--color-warning)' opacity='.28' />
        <rect x='76' y='111' width='30' height='6' rx='3' fill='var(--color-warning)' />
        <rect x='126' y='132' width='26' height='6' rx='3' fill='var(--il-tint-2)' />
        <rect x='21' y='147' width='46' height='19' fill='var(--color-warning)' opacity='.28' />
        <rect x='28' y='153' width='26' height='6' rx='3' fill='var(--color-warning)' />
        <rect x='76' y='174' width='34' height='6' rx='3' fill='var(--il-tint-2)' />
        <text x='94' y='212' textAnchor='middle' className='il-text il-text--caption' fontSize='10'>
          Spreadsheets and manual steps
        </text>
      </g>
      <path
        className='il-draw'
        style={step(2)}
        pathLength={1}
        d='M176 115c18 0 18 0 36 0'
        fill='none'
        stroke='var(--color-accent)'
        strokeWidth='2.5'
        strokeLinecap='round'
      />
      <path className='il-pop' style={step(3)} d='M209 107l10 8-10 8' fill='none' stroke='var(--color-accent)' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round' />
      <g className='il-rise' style={step(3)}>
        <rect x='230' y='24' width='152' height='172' rx='14' fill='var(--il-paper)' stroke='var(--il-line)' className='il-shadow' />
        <rect x='242' y='36' width='60' height='38' rx='9' fill='var(--il-tint)' />
        <rect x='250' y='45' width='26' height='7' rx='3.5' fill='var(--color-ink)' />
        <rect x='250' y='59' width='36' height='5' rx='2.5' fill='var(--il-tint-3)' />
        <rect x='310' y='36' width='60' height='38' rx='9' fill='var(--color-accent)' />
        <rect x='318' y='45' width='26' height='7' rx='3.5' fill='var(--il-paper)' />
        <rect x='318' y='59' width='36' height='5' rx='2.5' fill='var(--il-paper)' opacity='.7' />
      </g>
      <g className='il-rise' style={step(4)}>
        <rect x='246' y='108' width='12' height='26' rx='3.5' fill='var(--il-tint-2)' />
        <rect x='264' y='96' width='12' height='38' rx='3.5' fill='var(--il-tint-3)' />
        <rect x='282' y='102' width='12' height='32' rx='3.5' fill='var(--il-tint-2)' />
        <rect x='300' y='88' width='12' height='46' rx='3.5' fill='var(--color-accent)' />
        <rect x='318' y='98' width='12' height='36' rx='3.5' fill='var(--il-tint-3)' />
        <rect x='336' y='84' width='12' height='50' rx='3.5' fill='var(--color-accent)' />
        <path d='M242 134h128' stroke='var(--il-line)' />
      </g>
      <g className='il-pop' style={step(5)}>
        <Check cx={252} cy={156} r={7} />
        <rect x='266' y='153' width='70' height='6' rx='3' fill='var(--il-tint-2)' />
        <Check cx={252} cy={177} r={7} />
        <rect x='266' y='174' width='52' height='6' rx='3' fill='var(--il-tint-2)' />
      </g>
      <text x='306' y='218' textAnchor='middle' className='il-text il-text--strong il-text--caption il-rise' style={step(5)} fontSize='10'>
        One system your team shares
      </text>
    </>
  );
}

function EcommerceScene() {
  return (
    <>
      <g className='il-rise' style={step(0)}>
        <rect x='24' y='28' width='140' height='194' rx='14' fill='var(--il-paper)' stroke='var(--il-line)' />
        <rect x='34' y='38' width='120' height='92' rx='10' fill='var(--il-tint)' />
        <path d='M94 56l26 24-26 34-26-34z' fill='var(--color-accent)' />
        <path d='M68 80h52l-26 34z' fill='var(--color-accent-strong)' />
        <path d='M94 56l9 24H85z' fill='var(--il-tint-3)' />
        <rect x='34' y='142' width='82' height='8' rx='4' fill='var(--color-ink)' />
        <text x='34' y='173' className='il-text il-text--strong' fontSize='13'>
          Rs 4,500
        </text>
      </g>
      <g className='il-pop' style={step(1)}>
        <rect x='34' y='184' width='120' height='28' rx='14' fill='var(--color-accent)' />
        <text x='94' y='202' textAnchor='middle' className='il-text il-text--inverse' fontSize='11'>
          Add to cart
        </text>
      </g>
      <path
        className='il-draw'
        style={step(2)}
        pathLength={1}
        d='M172 125h22'
        fill='none'
        stroke='var(--color-accent)'
        strokeWidth='2.5'
        strokeLinecap='round'
      />
      <path className='il-pop' style={step(3)} d='M191 117l10 8-10 8' fill='none' stroke='var(--color-accent)' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round' />
      <g className='il-rise' style={step(3)}>
        <rect x='210' y='36' width='168' height='146' rx='14' fill='var(--il-paper)' stroke='var(--il-line)' className='il-shadow' />
        <text x='224' y='60' className='il-text il-text--strong' fontSize='11.5'>
          Order #1042
        </text>
        <rect x='224' y='74' width='90' height='6' rx='3' fill='var(--il-tint-2)' />
        <rect x='340' y='74' width='24' height='6' rx='3' fill='var(--il-tint-2)' />
        <rect x='224' y='90' width='70' height='6' rx='3' fill='var(--il-tint-2)' />
        <rect x='340' y='90' width='24' height='6' rx='3' fill='var(--il-tint-2)' />
        <path d='M224 108h140' stroke='var(--il-line)' strokeDasharray='3 4' />
        <text x='224' y='128' className='il-text il-text--muted' fontSize='10'>
          Total
        </text>
        <text x='364' y='128' textAnchor='end' className='il-text il-text--strong' fontSize='11.5'>
          Rs 4,500
        </text>
        <rect x='224' y='144' width='40' height='24' rx='6' fill='var(--il-tint)' stroke='var(--il-line)' />
        <rect x='230' y='151' width='18' height='4' rx='2' fill='var(--il-tint-3)' />
        <rect x='230' y='159' width='28' height='3' rx='1.5' fill='var(--il-tint-2)' />
        <rect x='272' y='144' width='40' height='24' rx='6' fill='var(--il-tint)' stroke='var(--il-line)' />
        <circle cx='287' cy='156' r='6' fill='var(--il-tint-3)' />
        <circle cx='297' cy='156' r='6' fill='var(--il-tint-2)' />
      </g>
      <g className='il-pop il-float' style={step(5)}>
        <rect x='264' y='164' width='118' height='44' rx='22' fill='var(--il-paper)' stroke='var(--il-line)' className='il-shadow' />
        <Check cx={288} cy={186} r={11} />
        <text x='308' y='183' className='il-text il-text--strong' fontSize='11.5'>
          Paid
        </text>
        <text x='308' y='197' className='il-text il-text--muted' fontSize='9'>
          Stock updated
        </text>
      </g>
    </>
  );
}

const SCENES: Record<ServiceSceneId, { label: string; render: () => ReactNode }> = {
  website: {
    label: 'A business website in a browser, with a new enquiry arriving from it.',
    render: WebsiteScene,
  },
  mobile: {
    label: 'A mobile app on a phone with an order notification, available on the App Store and Google Play.',
    render: MobileScene,
  },
  transform: {
    label: 'A spreadsheet with manual steps turning into one shared dashboard.',
    render: AutomationScene,
  },
  ecommerce: {
    label: 'A product page leading to a paid order, with stock updated.',
    render: EcommerceScene,
  },
};

export function ServiceScene({ id, className }: { id: ServiceSceneId; className?: string }) {
  const scene = SCENES[id];
  return (
    <div className={cn('service-scene', className)}>
      <svg className='light-surface' viewBox='0 0 400 250' role='img' aria-label={scene.label}>
        {scene.render()}
      </svg>
    </div>
  );
}
