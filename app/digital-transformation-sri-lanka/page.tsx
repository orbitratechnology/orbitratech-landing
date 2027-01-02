import type { Metadata, Viewport } from 'next';
import ServiceLandingPage from '@/components/ServiceLandingPage';
import { markdownAlternates, SPACE_VIEWPORT } from '@/lib/page-metadata';
import { SERVICE_PAGE_BY_SLUG, serviceOgImage } from '@/lib/service-pages';

const page = SERVICE_PAGE_BY_SLUG['digital-transformation-sri-lanka'];

export const viewport: Viewport = SPACE_VIEWPORT;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.description,
  alternates: markdownAlternates(`/${page.slug}`),
  other: { 'ai-summary': page.summary },
  openGraph: {
    title: `${page.metaTitle} | Orbitra Tech`,
    description: page.description,
    url: `/${page.slug}`,
    type: 'website',
    images: [serviceOgImage(page)],
  },
  twitter: {
    title: `${page.metaTitle} | Orbitra Tech`,
    description: page.description,
    card: 'summary_large_image',
    images: [serviceOgImage(page).url],
  },
};

export default function DigitalTransformationSriLankaPage() {
  return <ServiceLandingPage page={page} />;
}
