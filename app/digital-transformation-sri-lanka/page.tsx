import type { Metadata } from 'next';
import ServiceLandingPage from '@/components/ServiceLandingPage';
import { DEFAULT_OG_IMAGE } from '@/lib/constants';
import { markdownAlternates } from '@/lib/page-metadata';
import { SERVICE_PAGE_BY_SLUG } from '@/lib/service-pages';

const page = SERVICE_PAGE_BY_SLUG['digital-transformation-sri-lanka'];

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
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    title: `${page.metaTitle} | Orbitra Tech`,
    description: page.description,
    card: 'summary_large_image',
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function DigitalTransformationSriLankaPage() {
  return <ServiceLandingPage page={page} />;
}
