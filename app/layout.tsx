import type { Metadata, Viewport } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import {
  ADDRESS,
  CONTACT_EMAIL,
  DEFAULT_OG_IMAGE,
  LEGAL_NAME,
  PHONE_E164,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  WHATSAPP_PHONE,
  siteUrl,
} from '@/lib/constants';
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Website & App Development in Sri Lanka | Orbitra Tech',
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
    title: 'Website & App Development in Sri Lanka | Orbitra Tech',
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website & App Development in Sri Lanka | Orbitra Tech',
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
  legalName: LEGAL_NAME,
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
      sameAs: [
        'https://www.linkedin.com/in/mohamed-suhair-bilal-ahamed-bb5766344/',
      ],
    },
    {
      '@type': 'Person',
      name: 'Adhham Safwan',
      jobTitle: 'Co-Founder & CTO',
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
  description: DESCRIPTION,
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
        {/* Monetag Multitag ads. Works together with public/sw.js. */}
        <script
          src='https://quge5.com/88/tag.min.js'
          data-zone='328397'
          async
          data-cfasync='false'
        />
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
        {/* Microsoft Clarity loads on the first interaction (scroll, tap, key),
            so it adds no main-thread work or third-party cookies to page load.
            Calls made before then queue on the stub and replay once it loads. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d){w.clarity=w.clarity||function(){(w.clarity.q=w.clarity.q||[]).push(arguments)};var ev=["pointerdown","keydown","scroll","touchstart"],done=false;function load(){if(done)return;done=true;ev.forEach(function(e){w.removeEventListener(e,load,{passive:true})});var t=d.createElement("script");t.async=1;t.src="https://www.clarity.ms/tag/z1ubelp814";d.head.appendChild(t)}ev.forEach(function(e){w.addEventListener(e,load,{passive:true})})})(window,document);`,
          }}
        />
      </head>
      <body className='flex min-h-full flex-col'>
        <a href='#content' className='skip-link'>
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
