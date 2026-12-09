// Content for the GemFort landing page. Screen titles and captions are the
// ones on GemFort's own Google Play screenshots; each `body` describes only
// what that screenshot shows.

export type GemfortScreen = {
  id: string;
  src: string;
  /** Smaller copy for thumbnails and phones. */
  srcSmall: string;
  title: string;
  caption: string;
  body: string;
  alt: string;
};

export const GEMFORT_SCREENS: GemfortScreen[] = [
  {
    id: 'day',
    src: '/gemfort/day-at-a-glance.webp',
    srcSmall: '/gemfort/day-at-a-glance-540.webp',
    title: 'Your day at a glance',
    caption: 'Live rates, open approvals and top traders.',
    body: 'Open GemFort to see today’s exchange rates, the approval stones due back, and the traders you deal with, before the first call of the day.',
    alt: 'GemFort home screen with exchange rates for US dollar, yuan and baht, a marketplace card to browse gems and traders, and an approval due back in 14 days',
  },
  {
    id: 'find',
    src: '/gemfort/find-your-next-stone.webp',
    srcSmall: '/gemfort/find-your-next-stone-540.webp',
    title: 'Find your next stone',
    caption: 'Sapphires, rubies, emeralds and more.',
    body: 'Browse the market by gem, trader or lapidary. Filter by stone type and see the weight, price and seller of each listing at a glance.',
    alt: 'GemFort market screen searching gems, with filters for sapphires and rubies and listings for a padparadscha and a Colombian emerald with weights and prices',
  },
  {
    id: 'cost',
    src: '/gemfort/stone-cost.webp',
    srcSmall: '/gemfort/stone-cost-540.webp',
    title: 'Know what every stone cost',
    caption: 'Cost, state and location of each gem.',
    body: 'Every stone keeps its own record: weight, asking price, cost, who you bought it from, whether it is cut, where it is now, and whether it is listed or sold. Log a sale or an expense in a tap.',
    alt: 'GemFort stone record for a pigeon-blood ruby showing weight, cost, cut state, location, market and sale status, the seller it was bought from, and Sold and Expense buttons',
  },
  {
    id: 'approvals',
    src: '/gemfort/every-stone-accounted-for.webp',
    srcSmall: '/gemfort/every-stone-accounted-for-540.webp',
    title: 'Every stone, accounted for',
    caption: 'Who holds each gem, and until when.',
    body: 'Approval stones given and taken are tracked trader by trader, so you always know who holds each gem, what it is worth, and when it is due back.',
    alt: 'GemFort approvals screen for a trader, with given and taken tabs and a list of stones with their holder, value and how long each has been held',
  },
  {
    id: 'confidence',
    src: '/gemfort/trade-with-confidence.webp',
    srcSmall: '/gemfort/trade-with-confidence-540.webp',
    title: 'Trade gems with confidence',
    caption: 'Certified stones from verified traders.',
    body: 'See a stone’s photos, its certificate and the trader behind the listing, then share it or contact the seller directly.',
    alt: 'GemFort listing for a certified Colombian emerald with photos, price per carat and the trader selling it',
  },
];

/** Coloured stones traded on GemFort, with a tone for their swatch. */
export const GEM_TYPES: Array<{ name: string; color: string }> = [
  { name: 'Blue sapphire', color: 'oklch(58% 0.2 262)' },
  { name: 'Ruby', color: 'oklch(56% 0.22 18)' },
  { name: 'Emerald', color: 'oklch(66% 0.17 160)' },
  { name: 'Padparadscha', color: 'oklch(76% 0.13 45)' },
  { name: 'Spinel', color: 'oklch(58% 0.2 350)' },
  { name: 'Tourmaline', color: 'oklch(66% 0.15 145)' },
  { name: 'Yellow sapphire', color: 'oklch(84% 0.15 90)' },
  { name: 'Alexandrite', color: 'oklch(52% 0.13 320)' },
  { name: 'Cat’s eye', color: 'oklch(74% 0.12 80)' },
  { name: 'Garnet', color: 'oklch(45% 0.17 25)' },
];

export const GEMFORT_ROLES = [
  'Traders',
  'Lapidaries',
  'Laboratories',
  'Exporters',
  'Jewellers',
  'Suppliers',
  'Service providers',
];
