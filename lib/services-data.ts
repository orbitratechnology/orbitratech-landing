import type { ServiceSceneId } from '@/components/illustrations/ServiceScenes';

export type ServiceData = {
  id: ServiceSceneId;
  name: string;
  /** Who the service is for, shown as the eyebrow above the name. */
  tagline: string;
  description: string;
  details: string[];
};

export const SERVICES: ServiceData[] = [
  {
    id: 'website',
    name: 'Website development',
    tagline: 'For businesses that need more enquiries',
    description:
      'We design and ship marketing sites and product landing pages that load fast, read clearly on mobile, and guide visitors toward one action - not twelve.',
    details: [
      'Performance-first builds with Core Web Vitals in mind',
      'CMS or headless content when your team needs to edit copy',
      'Analytics and forms wired before launch, not after',
    ],
  },
  {
    id: 'mobile',
    name: 'Mobile apps',
    tagline: 'For founders and product teams',
    description:
      'Native iOS and Android experiences with the polish users expect - smooth navigation, reliable offline flows, and push notifications when they add real value.',
    details: [
      'App Store and Play Store submission support',
      'Shared design system across platforms where it saves time',
      'Backend APIs and auth integrated with your existing stack',
    ],
  },
  {
    id: 'transform',
    name: 'Business automation',
    tagline: 'For teams buried in manual work',
    description:
      'Custom software that replaces spreadsheets, manual handoffs, and brittle legacy tools with a system that matches how you actually work - choosing the right stack, not the trendiest one.',
    details: [
      'Workflow mapping before any code is written',
      'Phased rollouts so operations never stop',
      'Training and documentation your team can own',
    ],
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    tagline: 'For retailers selling online',
    description:
      'Online shops with secure checkout, inventory you can trust, and admin panels your staff will actually use - whether you sell locally or ship nationwide.',
    details: [
      'Payment gateways and invoicing set up correctly',
      'Product catalogues, variants, and stock alerts',
      'Order flows tuned for mobile buyers',
    ],
  },
];
