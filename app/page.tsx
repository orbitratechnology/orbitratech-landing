import type { Metadata, Viewport } from 'next'

import About from '@/components/About'
import ClientWork from '@/components/ClientWork'
import Contact from '@/components/Contact'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import { MobileCtaBar } from '@/components/MobileCtaBar'
import Nav from '@/components/Nav'
import { PageMotion } from '@/components/PageMotion'
import Products from '@/components/Products'
import Services from '@/components/Services'
import { ScrollBanner } from '@/components/space/ScrollBanner'
import { SpaceTheme } from '@/components/space/SpaceTheme'
import Stack from '@/components/Stack'
import Story from '@/components/Story'
import { DEFAULT_OG_IMAGE, SITE_DESCRIPTION, SITE_URL, siteUrl } from '@/lib/constants'
import { markdownAlternates, SPACE_VIEWPORT } from '@/lib/page-metadata'
import { SERVICE_PAGES } from '@/lib/service-pages'

// Self-canonical for the homepage only; child routes set their own.
export const metadata: Metadata = {
  alternates: markdownAlternates('/'),
  other: {
    'ai-summary':
      'Homepage of Orbitra Tech, a founder-led software studio in Beruwala, Sri Lanka, that builds websites, mobile apps, online stores, and business automation for a fixed price agreed before work starts. Covers why the studio exists, its mission and vision, services, client work, own products, how projects and pricing work, the tools it builds on, the founders, FAQ, and contact details.',
  },
}

export const viewport: Viewport = SPACE_VIEWPORT

const webPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_URL}/#webpage`,
  url: siteUrl('/'),
  name: 'Website, App & Software Development in Sri Lanka | Orbitra Tech',
  description: SITE_DESCRIPTION,
  inLanguage: 'en',
  isPartOf: { '@id': `${SITE_URL}/#website` },
  about: { '@id': `${SITE_URL}/#organization` },
  primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}${DEFAULT_OG_IMAGE.url}` },
}

const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Orbitra Tech services',
  itemListElement: SERVICE_PAGES.map((page, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: page.name,
    url: `${SITE_URL}/${page.slug}`,
  })),
}

// Section order is mirrored by lib/md/renderers/home.ts.
export default function Home() {
  return (
    <SpaceTheme scene='descent'>
      <PageMotion />
      <Nav />
      <main id='content' tabIndex={-1} className='min-w-0 outline-none'>
        {[webPageJsonLd, servicesJsonLd].map((schema) => (
          <script
            key={schema['@type']}
            type='application/ld+json'
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        <Hero />
        <Story />
        <ScrollBanner words={['Websites', 'Mobile apps', 'Online stores', 'Automation']} />
        <Services />
        <ClientWork />
        <Products />
        <ScrollBanner
          reverse
          words={['Fixed price', 'Agreed in writing', 'Built by the founders']}
        />
        <HowItWorks />
        <Stack />
        <About />
        <FAQ />
        <div id='contact' className='scroll-mt-28'>
          <Contact />
        </div>
      </main>
      <Footer />
      <MobileCtaBar />
    </SpaceTheme>
  )
}
