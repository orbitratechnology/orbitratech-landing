import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import GemFortLegalPage, {
  LegalCallout,
  LegalParagraph,
  LegalSection,
  LegalSubheading,
  LegalTable,
  type LegalNavItem,
} from '@/components/GemFortLegalPage';
import {
  DOCS_AUTH,
  DOCS_DESCRIPTION,
  DOCS_ENDPOINTS,
  DOCS_ERRORS_INTRO,
  DOCS_ERROR_CODES,
  DOCS_EXAMPLES,
  DOCS_NEGOTIATION,
  DOCS_SCOPE,
  DOCS_SUPPORT,
  DOCS_TITLE,
  DOCS_USAGE,
  ERROR_EXAMPLE,
} from '@/lib/api/docs';
import { DEFAULT_OG_IMAGE, DOCS_UPDATED, SITE_URL, siteUrl } from '@/lib/constants';
import { isoDate } from '@/lib/md/format';
import { markdownAlternates } from '@/lib/page-metadata';

// lib/md/renderers/docs.ts mirrors this page as markdown. Shared copy is in lib/api/docs.ts.

const TITLE = `${DOCS_TITLE} | GemFort and site content`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DOCS_DESCRIPTION,
  other: { 'ai-summary': DOCS_DESCRIPTION },
  alternates: markdownAlternates('/docs'),
  openGraph: {
    title: TITLE,
    description: DOCS_DESCRIPTION,
    url: siteUrl('/docs'),
    siteName: 'Orbitra Tech',
    type: 'article',
    images: [DEFAULT_OG_IMAGE],
  },
};

const navItems: LegalNavItem[] = [
  { id: 'coverage', text: 'What the API covers' },
  { id: 'authentication', text: 'Base URL and authentication' },
  { id: 'endpoints', text: 'Endpoints' },
  { id: 'examples', text: 'Example requests' },
  { id: 'errors', text: 'Errors' },
  { id: 'usage', text: 'Usage and support' },
];

const docsJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  '@id': `${siteUrl('/docs')}#article`,
  headline: DOCS_TITLE,
  description: DOCS_DESCRIPTION,
  url: siteUrl('/docs'),
  dateModified: isoDate(DOCS_UPDATED),
  inLanguage: 'en',
  isPartOf: { '@id': `${SITE_URL}/#website` },
  publisher: { '@id': `${SITE_URL}/#organization` },
  about: {
    '@type': 'WebAPI',
    name: 'Orbitra Tech API',
    description: DOCS_SCOPE,
    documentation: siteUrl('/docs'),
    provider: { '@id': `${SITE_URL}/#organization` },
  },
};

const linkClass =
  'font-semibold text-[var(--color-accent-strong)] underline underline-offset-4';
const cellHead = 'px-4 py-4 align-top font-semibold text-[var(--color-ink)]';
const cellBody = 'px-4 py-4 align-top text-[var(--color-ink-muted)]';

function CodeBlock({ label, children }: { label: string; children: string }) {
  return (
    // Focusable so keyboard users can scroll long lines.
    <pre
      tabIndex={0}
      role='region'
      aria-label={label}
      className='my-5 overflow-x-auto rounded-2xl border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-5 text-sm leading-relaxed text-[var(--color-ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]'>
      <code>{children}</code>
    </pre>
  );
}

function DocsTable({ headings, rows }: { headings: string[]; rows: ReactNode[][] }) {
  return (
    <LegalTable>
      <thead className='border-b border-[var(--color-rule)] bg-[var(--color-paper-3)]'>
        <tr>
          {headings.map((heading) => (
            <th key={heading} scope='col' className={cellHead}>
              {heading}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className='divide-y divide-[var(--color-rule)]'>
        {rows.map(([first, ...rest], index) => (
          <tr key={index}>
            <th scope='row' className={cellHead}>
              {first}
            </th>
            {rest.map((cell, cellIndex) => (
              <td key={cellIndex} className={cellBody}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </LegalTable>
  );
}

export default function DocsPage() {
  return (
    <GemFortLegalPage
      badge='Developers'
      title={DOCS_TITLE}
      description={DOCS_DESCRIPTION}
      asideTitle='On this page'
      navItems={navItems}
      backHref='/'
      backLabel='Back to home'>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(docsJsonLd) }}
      />

      <LegalCallout>
        <p>
          Machine-readable versions:{' '}
          <a href='/openapi.json' className={linkClass}>
            OpenAPI specification
          </a>
          {', '}
          <a href='/docs.md' className={linkClass}>
            this page as markdown
          </a>
          {', and '}
          <a href='/llms.txt' className={linkClass}>
            llms.txt
          </a>
          .
        </p>
      </LegalCallout>

      <LegalSection id='coverage' title='What the API covers'>
        <LegalParagraph>{DOCS_SCOPE}</LegalParagraph>
      </LegalSection>

      <LegalSection id='authentication' title='Base URL and authentication'>
        <CodeBlock label='Base URL'>{SITE_URL}</CodeBlock>
        <LegalParagraph>{DOCS_AUTH}</LegalParagraph>
      </LegalSection>

      <LegalSection id='endpoints' title='Endpoints'>
        <DocsTable
          headings={['Endpoint', 'Returns', 'Description']}
          rows={DOCS_ENDPOINTS.map((item) => [
            <code key='path'>GET {item.path}</code>,
            item.returns,
            item.description,
          ])}
        />
        <LegalParagraph>{DOCS_NEGOTIATION}</LegalParagraph>
      </LegalSection>

      <LegalSection id='examples' title='Example requests'>
        {DOCS_EXAMPLES.map((item) => (
          <div key={item.title}>
            <LegalSubheading>{item.title}</LegalSubheading>
            <CodeBlock label={item.title}>{item.code}</CodeBlock>
          </div>
        ))}
      </LegalSection>

      <LegalSection id='errors' title='Errors'>
        <LegalParagraph>{DOCS_ERRORS_INTRO}</LegalParagraph>
        <CodeBlock label='Example error response'>
          {JSON.stringify(ERROR_EXAMPLE, null, 2)}
        </CodeBlock>
        <DocsTable
          headings={['Code', 'Status', 'Meaning']}
          rows={DOCS_ERROR_CODES.map((item) => [
            <code key='code'>{item.code}</code>,
            item.status,
            item.meaning,
          ])}
        />
      </LegalSection>

      <LegalSection id='usage' title='Usage and support'>
        <LegalParagraph>
          {DOCS_USAGE}{' '}
          <a href='/ai.txt' className={linkClass}>
            Read ai.txt
          </a>
          .
        </LegalParagraph>
        <LegalParagraph>{DOCS_SUPPORT}</LegalParagraph>
      </LegalSection>
    </GemFortLegalPage>
  );
}
