import type { Metadata, Viewport } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import CookieConsent from '@/components/CookieConsent';
import {
  ADDRESS,
  CONTACT_EMAIL,
  DEFAULT_OG_IMAGE,
  LEGAL_NAME,
  PHONE_E164,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_SLOGAN,
  SITE_URL,
  SOCIAL_LINKS,
  WHATSAPP_PHONE,
  siteUrl,
} from '@/lib/constants';
import { FOUNDERS } from '@/lib/home-content';
import { SERVICE_PAGES } from '@/lib/service-pages';
import { cn } from "@/lib/utils";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-poppins',
  display: 'swap',
  adjustFontFallback: true,
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
  adjustFontFallback: true,
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#fafbfd',
};

const DESCRIPTION = SITE_DESCRIPTION;
const HOME_TITLE = 'Website, App & Software Development in Sri Lanka | Orbitra Tech';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: '%s | Orbitra Tech',
  },
  description: DESCRIPTION,
  authors: [
    { name: 'Bilal Ibn Suhair' },
    { name: 'Adhham Safwan', url: 'https://adhham.dev' },
  ],

  // Icons come from the app/icon.png, app/apple-icon.png and app/favicon.ico
  // file conventions (small, correctly sized files).
  openGraph: {
    type: 'website',
    siteName: 'Orbitra Tech',
    title: HOME_TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  category: 'technology',
  // Pages with their own summary override this.
  other: { 'ai-summary': DESCRIPTION },
};

const ORG_ID = `${SITE_URL}/#organization`;

const POSTAL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: ADDRESS.street,
  addressLocality: ADDRESS.locality,
  addressCountry: ADDRESS.countryCode,
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': ORG_ID,
  name: SITE_NAME,
  // Names people search for Orbitra by.
  alternateName: ['Orbitra', 'Orbitra Technology', 'OrbitraTech'],
  legalName: LEGAL_NAME,
  slogan: SITE_SLOGAN,
  identifier: {
    '@type': 'PropertyValue',
    propertyID: 'Sri Lanka company registration number',
    value: 'PV 00362568',
  },
  url: siteUrl('/'),
  logo: `${SITE_URL}/orbitra_logo.png`,
  image: `${SITE_URL}/orbitra_logo.png`,
  description: DESCRIPTION,
  email: CONTACT_EMAIL,
  telephone: PHONE_E164,
  address: POSTAL_ADDRESS,
  // The hours Orbitra answers enquiries (RESPONSE_TIME in lib/constants.ts).
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '20:00',
  },
  areaServed: [
    { '@type': 'Country', name: 'Sri Lanka' },
    'Worldwide (remote)',
  ],
  knowsAbout: [
    'Website development',
    'Mobile app development',
    'E-commerce development',
    'Business process automation',
    'Custom software development',
  ],
  makesOffer: SERVICE_PAGES.map((page) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: page.name,
      url: `${SITE_URL}/${page.slug}`,
    },
  })),
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: PHONE_E164,
      email: CONTACT_EMAIL,
      contactType: 'sales',
      areaServed: 'Worldwide',
      availableLanguage: ['English', 'Sinhala'],
      url: `https://wa.me/${WHATSAPP_PHONE}`,
    },
    {
      '@type': 'ContactPoint',
      name: 'Data protection contact (Bilal Ibn Suhair, CEO)',
      email: CONTACT_EMAIL,
      telephone: PHONE_E164,
      contactType: 'data protection',
      url: siteUrl('/privacy-policy'),
    },
  ],
  sameAs: SOCIAL_LINKS,
  founder: [
    {
      '@type': 'Person',
      name: 'Bilal Ibn Suhair',
      jobTitle: 'Co-Founder & CEO',
      image: `${SITE_URL}${FOUNDERS[0].image}`,
      worksFor: { '@id': ORG_ID },
      sameAs: [
        'https://www.linkedin.com/in/mohamed-suhair-bilal-ahamed-bb5766344/',
      ],
    },
    {
      '@type': 'Person',
      name: 'Adhham Safwan',
      jobTitle: 'Co-Founder & CTO',
      image: `${SITE_URL}${FOUNDERS[1].image}`,
      worksFor: { '@id': ORG_ID },
      url: 'https://adhham.dev',
      sameAs: ['https://www.linkedin.com/in/adhham', 'https://x.com/AdhhamDev'],
    },
  ],
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: siteUrl('/'),
  name: SITE_NAME,
  alternateName: 'Orbitra',
  description: DESCRIPTION,
  inLanguage: 'en',
  publisher: { '@id': ORG_ID },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      data-scroll-behavior='smooth'
      className={cn('h-full antialiased font-sans', poppins.variable, inter.variable)}>
      <head>
        <meta name='apple-mobile-web-app-title' content='Orbitra Tech' />
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
      </head>
      <body className='flex min-h-full flex-col'>
        <a href='#content' className='skip-link'>
          Skip to main content
        </a>
        <CookieConsent />
        {children}
      </body>
    </html>
  );
}
