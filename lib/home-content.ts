// Homepage section copy. The section components render it as HTML and
// lib/md/renderers/home.ts renders it as markdown, so both stay in step.

export const HERO_TRUST_POINTS = [
  'Fixed scope and price, agreed in writing before work starts',
  'You work directly with the founders who build it',
  'Client work in Sri Lanka, Australia, and the UK',
] as const;

// Eyebrow, heading, and lead for each homepage section, in page order.
export const SECTION_COPY = {
  services: {
    eyebrow: 'Services',
    title: 'What we build for growing businesses',
    lead: 'Four services, each priced for the outcome rather than the hours. Find the problem closest to yours.',
  },
  work: {
    eyebrow: 'Client work',
    title: 'Projects we have built for clients',
    lead: 'Digital platforms and web applications across events, healthcare, travel, jewellery, gemstones, and agriculture, for clients in Sri Lanka, Australia, and the UK.',
  },
  products: {
    eyebrow: 'Our products',
    title: 'Products we are building ourselves',
    lead: 'Alongside client work, we design and build our own products. They show how we take software from idea to release, and each is labelled with where it honestly stands today.',
  },
  pricing: {
    eyebrow: 'How it works and pricing',
    title: 'A fixed price, agreed before we start',
    lead: 'We do not bill by the hour. Every project is quoted as a fixed price for a written scope, so you know the total before you commit.',
  },
  stack: {
    eyebrow: 'What we connect and build on',
    title: 'One product, connected to everything your business runs on',
    lead: 'We build your website or app as the hub, then connect payments, data, and notifications so your business runs on software, not spreadsheets.',
  },
  about: {
    eyebrow: 'About',
    title: 'Built in Beruwala by the two people you will work with',
    lead: 'Orbitra Tech (Pvt) Ltd is a founder-led software studio in Beruwala, Sri Lanka. Bilal and Adhham scope, build, and stand behind your project, and they are the people you talk to. We also build our own products, so we live with the same engineering decisions we recommend.',
  },
  faq: {
    eyebrow: 'Questions',
    title: 'What people ask before hiring us',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Tell us what you are trying to fix',
    lead: 'A short message is enough to start, and there is no commitment. You do not need to know yet whether you need a website, an app, or custom software.',
  },
} as const;

// The integration diagram: who uses the product, and what it connects to.
export const STACK_INPUTS = [
  { title: 'Customers', body: 'Web and mobile buyers' },
  { title: 'Your team', body: 'Staff and admin users' },
  { title: 'Operations', body: 'Orders, stock, and fulfilment' },
] as const;

export const STACK_OUTPUTS = [
  { title: 'Payments', body: 'Cards, wallets, and local gateways' },
  { title: 'Database', body: 'Secure customer and order data' },
  { title: 'Alerts', body: 'Email and order notifications' },
] as const;

export const STACK_TOOLS_NOTE =
  'The databases, cloud services, AI APIs, and commerce platforms we build on. These are the tools we use, not client logos.';

export const STACK_PAYMENTS_NOTE =
  'Card networks, wallets, and local gateways we integrate, so Sri Lankan businesses can get paid without friction.';

export const PRICING_FACTORS_INTRO =
  'Two projects of the same type can cost very different amounts. These are the factors that move a quote up or down.';

// Hero copy. The H1 is the eyebrow plus the two headline lines.
export const HERO = {
  eyebrow: 'Website & app development in Sri Lanka',
  headline: ['Your business at the centre.', 'Software built around it.'],
  lead: 'designs and builds websites, mobile apps, online stores, and business automation for growing companies in Sri Lanka and worldwide. We scope the smallest build that fixes your problem, at a price agreed before we start.',
} as const;

// The story band: why Orbitra exists, told as before and after.
export const STORY = {
  eyebrow: 'Why Orbitra exists',
  title: 'From WhatsApp chaos to one system that runs the business',
  intro:
    'Many growing businesses run on the same patchwork: orders in WhatsApp, stock in a spreadsheet, and a website nobody has updated in years. It works until the business grows. We replace the patchwork with software built around how you actually work.',
  beforeLabel: 'Before',
  afterLabel: 'With Orbitra',
  before: [
    { title: 'Orders in WhatsApp', body: 'Scattered across chats and easy to miss.' },
    { title: 'Stock in a spreadsheet', body: 'Many copies, and nobody sure which is right.' },
    { title: 'A website nobody updates', body: 'Looks dated and brings in few enquiries.' },
  ],
  after: [
    { title: 'One place for orders', body: 'Every order recorded, tracked, and paid.' },
    { title: 'Live stock and records', body: 'Your team sees the same numbers on any device.' },
    { title: 'A site that brings enquiries', body: 'Fast, clear on a phone, and easy to keep current.' },
  ],
} as const;

export const MISSION =
  'Make high-end web and mobile accessible to every Sri Lankan entrepreneur ready to digitize.';

export const VISION =
  'A Sri Lanka where every growing business runs on software built around the way it actually works.';

// The short film in the story band (public/video, built by scripts/render-story-video.mjs).
export const STORY_VIDEO = {
  name: 'How Orbitra Tech turns WhatsApp chaos into one system',
  description:
    'A 24-second silent film with captions: orders in WhatsApp, stock in a spreadsheet, and an outdated website become one system with a website, mobile app, online store, and automation, built by Orbitra Tech for a fixed price agreed in writing, with a review at every milestone and launch, training, and support.',
  captions: [
    'Orders in WhatsApp. Stock in a spreadsheet. A website nobody updates.',
    'Orbitra Tech puts your business at the centre.',
    'A website, a mobile app, an online store, and automation, built around how you work.',
    'Fixed price, agreed in writing. Built by the founders.',
  ],
  poster: '/video/orbitra-story-poster.webp',
  mp4: '/video/orbitra-story.mp4',
  width: 1280,
  height: 720,
  durationSeconds: 24,
  uploadDate: '2027-01-02',
} as const;

// One path from first message to launch. The price is fixed at step 2.
export const HOW_IT_WORKS_STEPS = [
  {
    title: 'Free first conversation',
    body: 'Tell us the problem on WhatsApp, email, or a call, and what you have tried so far. No brief or preparation needed.',
  },
  {
    title: 'Written scope and fixed price',
    body: 'What is included, what is not, the milestones, and the total, in writing, before any work starts.',
  },
  {
    title: 'Design and build in milestones',
    body: 'We prototype, build, and show you the work at each milestone. If something needs to change, we agree the change and its cost with you first.',
  },
  {
    title: 'Launch, training, and support',
    body: 'Go live with training and handover. Stay on for updates as your business grows.',
  },
] as const;

export const PRICING_COST_FACTORS = [
  'Number of pages, screens, or features',
  'Design complexity and custom interactions',
  'Integrations with payments, accounting, or existing systems',
  'Content: who writes the copy and supplies photos',
  'Security, privacy, and compliance requirements',
  'Hosting, maintenance, and support after launch',
  'Third-party services and licences',
] as const;

export const HOME_FAQS = [
  {
    question: 'How much does a website, app, or custom software project cost?',
    answer:
      'It depends on scope: the number of pages or features, integrations, design complexity, and who supplies the content. After a free first conversation we send a written scope with a fixed price, so you know the total before you commit. If you want a ballpark first, a short description is enough for an indicative range.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'That also depends on scope. Your quote includes a timeline broken into milestones, and you review the work at each one. Well-defined projects move faster, so we often suggest starting with the smallest release that solves the main problem.',
  },
  {
    question: 'I am not sure whether I need a website, an app, or custom software. Can you help?',
    answer:
      'Yes. Describe the problem you want to solve, such as more enquiries, fewer manual steps, or taking orders online, and we will recommend the simplest option that solves it. Sometimes that is a better website rather than an app.',
  },
  {
    question: 'Do you work with businesses outside Sri Lanka?',
    answer:
      'Yes. Orbitra Tech is based in Beruwala, Sri Lanka, and works with clients remotely by video call, email, and WhatsApp. Clients include Event Hero, an Australian events startup, and OncsCare, a UK healthcare platform. Sri Lanka is on UTC+5:30, which overlaps working hours in the Gulf, Europe, and much of Asia-Pacific. We do not have offices outside Sri Lanka.',
  },
  {
    question: 'Who will I actually work with?',
    answer:
      'The founders. Bilal handles scope, communication, and delivery, and Adhham leads architecture and engineering. You talk to the people building your project, not an account manager.',
  },
  {
    question: 'What happens after launch?',
    answer:
      'We train your team and hand over documentation so you are not dependent on us for day-to-day use. If you want ongoing updates, fixes, or new features, that can be included in your quote or arranged later.',
  },
  {
    question: 'What is the difference between your client work and your products?',
    answer:
      'Client work, such as Event Hero and OncsCare, is built for a client and their business. Callnet, Worknet, GemFort, and Hermade are Orbitra’s own products, at stages from planning to release, and each one is labelled with its current status. GemFort is live on Google Play.',
  },
] as const;

// Plain facts about how Orbitra works. Do not add client counts, project
// totals, or satisfaction scores here unless they can be verified and linked
// to evidence (named clients, case studies, or published reviews).
export const ABOUT_FACTS = [
  {
    title: 'Founder-led',
    body: 'You talk directly to the people who scope and build your project.',
  },
  {
    title: 'One team, every platform',
    body: 'Web, iOS, Android, and the back end they share.',
  },
  {
    title: 'Fixed scope',
    body: 'Price and milestones agreed in writing before work starts.',
  },
  {
    title: 'UTC+5:30',
    body: 'Overlaps working hours in the Gulf, Europe, and much of Asia-Pacific.',
  },
] as const;

export const FOUNDERS = [
  {
    name: 'Bilal',
    fullName: 'Bilal Ibn Suhair',
    role: 'Co-Founder & CEO',
    bio: 'Leads client strategy, commercial development, and delivery - building Orbitra from zero into a full-service digital engineering firm.',
    onYourProject:
      'Your main point of contact: scoping, quotes, timelines, and keeping delivery on track.',
    image: '/founders/bilal.webp',
  },
  {
    name: 'Adhham',
    fullName: 'Adhham Safwan',
    role: 'Co-Founder & CTO',
    bio: 'Architects native mobile and modern web systems - every build meets the bar we would ship for our own products.',
    onYourProject:
      'Owns the technical decisions: architecture, code quality, and how your web and mobile apps are built and released.',
    image: '/founders/adhham.webp',
    website: 'https://adhham.dev',
  },
] as const;
