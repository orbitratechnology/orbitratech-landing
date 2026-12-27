import type { MetadataRoute } from 'next'
import { CONTENT_UPDATED, DOCS_UPDATED, GEMFORT_LEGAL_UPDATED, GEMFORT_PRIVACY_UPDATED, LEGAL_UPDATED, PRIVACY_UPDATED, SITE_URL } from '@/lib/constants'
import { LANDING_PRODUCTS } from '@/lib/landing-data'
import { SERVICE_PAGES } from '@/lib/service-pages'

const LEGAL_PATHS = [
  '/worknet/privacy-policy',
  '/worknet/terms-and-conditions',
  '/gemfort/privacy-policy',
  '/gemfort/terms-and-conditions',
  '/gemfort/delete-account',
]

// GemFort's policy and Terms are dated separately from the other legal pages.
const GEMFORT_LEGAL_DATES: Record<string, Date> = {
  '/gemfort/privacy-policy': GEMFORT_PRIVACY_UPDATED,
  '/gemfort/terms-and-conditions': GEMFORT_LEGAL_UPDATED,
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...SERVICE_PAGES.map((page) => ({
      url: `${SITE_URL}/${page.slug}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...LANDING_PRODUCTS.map((product) => ({
      url: `${SITE_URL}${product.href}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    {
      url: `${SITE_URL}/docs`,
      lastModified: DOCS_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: PRIVACY_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    ...LEGAL_PATHS.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: GEMFORT_LEGAL_DATES[path] ?? LEGAL_UPDATED,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    })),
  ]
}
