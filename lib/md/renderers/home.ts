import { PAYMENT_LOGOS, TECHNOLOGY_LOGOS } from '@/lib/brand-logos';
import { CLIENT_PROJECTS } from '@/lib/client-projects';
import {
  ADDRESS_DISPLAY,
  CONTACT_EMAIL,
  CONTENT_UPDATED,
  PHONE_DISPLAY,
  RESPONSE_TIME,
  WHATSAPP_PHONE,
} from '@/lib/constants';
import {
  ABOUT_FACTS,
  FOUNDERS,
  HERO,
  HERO_TRUST_POINTS,
  HOME_FAQS,
  HOW_IT_WORKS_STEPS,
  MISSION,
  PRICING_COST_FACTORS,
  PRICING_FACTORS_INTRO,
  SECTION_COPY,
  STACK_INPUTS,
  STACK_OUTPUTS,
  STACK_PAYMENTS_NOTE,
  STACK_TOOLS_NOTE,
  STORY,
  STORY_VIDEO,
  VISION,
} from '@/lib/home-content';
import { LANDING_PRODUCTS, PRODUCT_STATUS_NOTES } from '@/lib/landing-data';
import { SERVICE_PAGE_BY_NAME, SERVICE_PAGES } from '@/lib/service-pages';
import { SERVICES } from '@/lib/services-data';
import { faq, link, list, markdownDocument, orderedList, section } from '../format';

export const HOME_TITLE = 'Orbitra Tech: Website, app & software development in Sri Lanka';

export const HOME_SUMMARY = `Orbitra Tech ${HERO.lead}`;

const heading = (copy: { eyebrow: string; title: string }) => `${copy.eyebrow}: ${copy.title}`;
const titled = (items: readonly { title: string; body: string }[]) =>
  items.map((item) => `**${item.title}**: ${item.body}`);

// Mirrors app/page.tsx in section order.
export function renderHome() {
  return markdownDocument({
    title: HOME_TITLE,
    summary: HOME_SUMMARY,
    path: '/',
    lastModified: CONTENT_UPDATED,
    sections: [
      `**${HERO.headline.join(' ')}**\n\n${list(HERO_TRUST_POINTS)}\n\nNo commitment needed. ${RESPONSE_TIME}`,
      section(
        heading(STORY),
        STORY.intro,
        `### ${STORY.beforeLabel}\n\n${list(titled(STORY.before))}`,
        `### ${STORY.afterLabel}\n\n${list(titled(STORY.after))}`,
        `### Our mission\n\n${MISSION}`,
        `### Our vision\n\n${VISION}`,
        `### Video: ${STORY_VIDEO.name}\n\n${STORY_VIDEO.description}\n\n${list([
          `Video (MP4): ${link(STORY_VIDEO.mp4, STORY_VIDEO.mp4)}`,
          ...STORY_VIDEO.captions.map((caption) => `Caption: ${caption}`),
        ])}`,
      ),
      section(
        heading(SECTION_COPY.services),
        SECTION_COPY.services.lead,
        SERVICES.map((service) => {
          const page = SERVICE_PAGE_BY_NAME[service.name];
          return [
            `### ${service.name}`,
            `*${service.tagline}.* ${service.description}`,
            list(service.details),
            page ? `More: ${link(page.linkLabel, `/${page.slug}`)}` : '',
          ]
            .filter(Boolean)
            .join('\n\n');
        }).join('\n\n'),
      ),
      section(
        heading(SECTION_COPY.work),
        SECTION_COPY.work.lead,
        CLIENT_PROJECTS.map((project) =>
          [
            `### ${project.name}`,
            list(
              [
                `Type: ${project.type}`,
                `Sector: ${project.sector}`,
                project.location && `Location: ${project.location}`,
                project.status && `Status: ${project.status}`,
                project.url ? `Live site: ${link(project.displayUrl ?? project.url, project.url)}` : 'No public link',
              ].filter((item): item is string => Boolean(item)),
            ),
            project.description,
          ].join('\n\n'),
        ).join('\n\n'),
      ),
      section(
        heading(SECTION_COPY.products),
        SECTION_COPY.products.lead,
        LANDING_PRODUCTS.map((product) =>
          [
            `### ${link(product.title, product.href)} (${product.status})`,
            product.description,
            `What it demonstrates: ${product.demonstrates}`,
            `Status: ${PRODUCT_STATUS_NOTES[product.status]}`,
            product.googlePlay && `Download: ${link(`${product.title} on Google Play`, product.googlePlay.url)}`,
          ]
            .filter(Boolean)
            .join('\n\n'),
        ).join('\n\n'),
      ),
      section(
        heading(SECTION_COPY.pricing),
        SECTION_COPY.pricing.lead,
        orderedList(titled(HOW_IT_WORKS_STEPS)),
        `### What affects the price\n\n${PRICING_FACTORS_INTRO}\n\n${list(PRICING_COST_FACTORS)}`,
      ),
      section(
        heading(SECTION_COPY.stack),
        SECTION_COPY.stack.lead,
        `### Who uses it\n\n${list(titled(STACK_INPUTS))}`,
        `### What it connects to\n\n${list(titled(STACK_OUTPUTS))}`,
        `### Tools we build with\n\n${STACK_TOOLS_NOTE}\n\n${list(TECHNOLOGY_LOGOS.map((logo) => logo.name))}`,
        `### Payments we integrate\n\n${STACK_PAYMENTS_NOTE}\n\n${list(
          PAYMENT_LOGOS.map((logo) => (logo.caption ? `${logo.name} (${logo.caption})` : logo.name)),
        )}`,
      ),
      section(
        heading(SECTION_COPY.about),
        SECTION_COPY.about.lead,
        FOUNDERS.map(
          (founder) =>
            `### ${founder.fullName}, ${founder.role}\n\n${founder.bio}\n\nOn your project: ${founder.onYourProject}`,
        ).join('\n\n'),
        `### How we work\n\n${list(titled(ABOUT_FACTS))}`,
      ),
      section(SECTION_COPY.faq.title, faq(HOME_FAQS)),
      section(
        heading(SECTION_COPY.contact),
        SECTION_COPY.contact.lead,
        list([
          `Project enquiry form: ${link('orbitratech.net/#contact', '/#contact')}`,
          `Email: ${link(CONTACT_EMAIL, `mailto:${CONTACT_EMAIL}`)}`,
          `Phone & WhatsApp: ${PHONE_DISPLAY} (${link('WhatsApp', `https://wa.me/${WHATSAPP_PHONE}`)})`,
          `Address: ${ADDRESS_DISPLAY}`,
          RESPONSE_TIME,
        ]),
      ),
    ],
    related: [
      ...SERVICE_PAGES.map((page) => ({ text: page.linkLabel, href: `/${page.slug}` })),
      { text: 'API documentation', href: '/docs' },
    ],
  });
}
