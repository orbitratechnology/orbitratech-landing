# DESIGN.md - Orbitra Tech

## Context (from discovery)

- Artifact type: portfolio and brand site with product detail pages
- Positioning: creative and practical
- Audience: non-technical visitors evaluating Orbitra's owned products | Primary action: understand a product and contact Orbitra
- Adjectives: grounded, human, practical, specific
- Visual word translations: grounded -> quiet surfaces and restrained effects; human -> direct copy and visible real-world roles; practical -> strong left alignment and useful labels; specific -> product diagrams tied to each product's actual workflow
- Aesthetic essence (3 words): editorial, tactile, useful
- Single-minded proposition: Orbitra builds focused digital products around real work, real communities, and the details generic software misses.
- Archetype (optional): Creator
- References: admire Stripe and Linear for hierarchy and product-first explanation; avoid generic SaaS hero templates, stock imagery, and decorative dashboards
- Mode: dark space theme on marketing and product pages (see Space theme), light on legal and docs pages | Density: airy with balanced detail
- Constraints: Next.js App Router, RSC-first pages, client animation only in leaf components, WCAG 2.2 AA, no fabricated metrics or product claims

## Homepage and service pages (2027-01)

- Single-minded proposition: your business at the centre, software built around it.
- Signature move: the orbit, taken from the logo. The hero shows "Your business" at the centre with the four things Orbitra builds (website, mobile app, online store, automation) in orbit (`components/illustrations/OrbitScene.tsx`). The same idea carries the story film and the social cards.
- Story order: hero, why Orbitra exists (before and after, film, mission, vision), services, client work, products, how it works and pricing, what we connect and build on, about, FAQ, contact. `lib/md/renderers/home.ts` mirrors it.
- Ink band: one dark section per page (`.ink-band`, the story on the homepage and the closing call to action on service pages). Text on it uses the `--color-on-ink*` tokens and `--color-accent-bright`.
- Illustrations: hand-built SVG in the brand palette (`--il-*` tokens), one scene per service (`components/illustrations/ServiceScenes.tsx`). No stock animation or clip-art. Sample figures inside an illustration are interface placeholders, never claims.
- Motion: CSS only on these pages. Scroll-driven reveals and scene assembly (`animation-timeline: view()`), the timeline fill, and hover lifts. The hero orbit is the one thing that moves on its own, so it has a pause control. All of it is inside `prefers-reduced-motion: no-preference`, and every resting state is the finished state.
- Generated media: the story film (`public/video`, built by `scripts/render-story-video.mjs` from `scripts/story-video/scene.html`) and the social cards (`public/og`, built by `scripts/render-og.mjs`). Re-render them when their copy changes.
- Section copy lives in `lib/home-content.ts` (`SECTION_COPY`, `STORY`, `HOW_IT_WORKS_STEPS`) so the page and its markdown twin cannot drift.

## Space theme (2027-01)

- Where: the homepage, the four service pages, and the Callnet, Worknet and Hermade product pages, each wrapped in `<SpaceTheme>` (`components/space`). GemFort keeps its own dark look. Legal and docs pages stay light: they are documents to read.
- Why space: the name and the logo are an orbit. The client's business is the planet; what Orbitra builds is what orbits it.
- Mode: dark. `.space-theme` in `tokens.css` swaps the colour tokens, so components need no dark styles of their own. Use `.light-surface` on anything that must stay a light "screen" (the UI mock-ups in the illustrations). Text tokens keep at least 4.5:1 on the sky and on cards.
- Backdrop: a fixed scene behind every section (`SpaceBackdrop`): nebulae, three star layers and the logo's orbit rings. Sections are transparent windows onto it; cards are the solid surfaces.
- Depth: each backdrop layer travels a different distance over the page (far stars least, nebulae most). Planets and moons behind sections (`SpaceBody`) drift against the scroll. The hero ends in a planet's horizon that rises as the hero scrolls away, while the copy and the orbit lift off at different speeds.
- Scroll effects: content rises into view, illustration parts assemble, the timeline fills, the story film grows into place, work screenshots pan inside their frames, and the outlined banners slide sideways. All are tied to the scroll position, so nothing moves unless the visitor scrolls. `ScrollFx` gives Safari before 26 and Firefox before 159 the rise-into-view and the backdrop parallax.
- Motion that runs by itself: the hero orbit and the hero's ambient film, which share the hero's pause control, and the story film. The hero film loads after the page, on screens 768px and wider, never with reduced motion or data saver on, and fades in over its still. The story film has no player controls: it plays while a quarter of it is on screen, the whole film is a button that pauses and resumes it, and under reduced motion it waits for a click.
- Artwork: generated from code with fixed seeds, not photographed or bought. `node scripts/render-space-art.mjs` writes the nebulae, star tiles, planets and hero film into `public/space`. Keep new artwork in the logo's blues; no other hues.
- Artwork formats: nebulae and the hero still are 10-bit AVIF with a WebP fallback (`image-set()`, `<picture>`); star tiles are WebP at twice their CSS size; the hero film is 1080p at 30 fps in AV1, then HEVC, then H.264 at 720p, chosen by `canPlayType`. A fine static grain over the backdrop keeps the dark gradients from banding.
- Readability on the sky: nebula highlights are rolled off in the generator so the dimmest text colour keeps 4.5:1 on the brightest patch. Planets (`SpaceBody`) sit in the page margins from 1440px; below that they are dimmed to 26% because they can pass behind text. No text sits on the hero's horizon glow.
- Performance rules: backdrop images are small WebP tiles or opaque images blended with `screen`; the one image visible at load is preloaded; nothing in the backdrop is an animated `filter` or `backdrop-filter`.

## Aesthetic

- Direction: editorial utility
- Defining trait: each page explains one product through its users and working sequence before listing capabilities
- Signature move: a product-specific operating diagram in the hero, showing the people, records, or handoffs that product organizes

## Typography

- Display: Poppins | source: Google Fonts | license: OFL
- Body: Inter | source: self-hosted subset in `app/fonts` (Google's copy has no slashed zero) | license: OFL
- Numerals: slashed zero everywhere in body text (`font-variant-numeric: slashed-zero`)
- Smallest text: 12px, weight 500 or heavier. Opening quotation marks hang outside the text block
- Mono (if used): none
- Scale: ratio Major Third, base 16px. Existing project tokens define the display, heading, body, and caption steps.
- Weights: 500/600/700 | Measure: 65-75ch | Tracking notes: tighten display headings only; keep body copy open and left aligned

## Color

- Strategy: keep Orbitra's cool blue identity, with paper whites and dark ink doing most of the work. The accent is reserved for action, focus, and product-specific diagram signals.
- Distribution: 60 neutral / 30 brand / 10 accent
- Palette (role -> OKLCH | hex fallback):
  - bg: oklch(99.2% 0.006 240) | #f8fafc
  - surface: oklch(100% 0 0) | #ffffff
  - fg: oklch(24% 0.04 260) | #172033
  - muted: oklch(35% 0.02 260) | #3f4654
  - border: oklch(91% 0.012 240) | #dfe5ed
  - accent: oklch(52% 0.16 240) | #2878c8
  - accent-fg: oklch(45% 0.17 240) | #1762ac
  - success / warning / error: oklch(52% 0.14 155) / oklch(72% 0.14 85) / oklch(55% 0.18 28)
- Dark mode overrides (if both): not in scope for these pages

## Spacing, radius, shadow

- Spacing base: 4px, using the existing 0.25rem to 6rem rhythm
- Radius: 12px for cards and 9999px for pills and buttons
- Shadow approach: soft elevation for primary cards; use defined borders for secondary grouping and never stack both heavily. Shadows take the hue of the surface they fall on (`--color-shadow*` tokens); never plain black

## Layout and composition

- Grid: wide 12-column-inspired editorial rail, implemented with responsive CSS grids and a `max-w-7xl` container
- Spacing rhythm: tight within a copy group, generous between narrative sections
- Signature layout move: the hero pairs a left-aligned product argument with a concrete diagram of the product's working world
- Density: airy | Scanning: F-shaped for copy, Z-shaped for the hero action
- Responsive: mobile-first | breakpoints: 640px, 768px, 1024px, 1280px

## Components and states

- Button hierarchy: primary filled, secondary outlined, tertiary text. All buttons come from the `.btn-*` classes in `app/globals.css`; `buttonVariants` in `components/ui/button.tsx` maps onto the same classes
  - Sizes: `.btn-cta` 44px, `.btn-cta-lg` 48px, `.btn-icon` 44px circle; `.btn-cta-fluid` goes full width below 640px
  - Variants: `.btn-brand` (one per view), `.btn-whatsapp` (only for actions that open WhatsApp), `.btn-outline` (secondary on paper), `.btn-inverse` (secondary on ink bands), `.btn-ghost` (utility controls), `.btn-link` (tertiary text, 44px hit area without layout change)
  - States: hover darkens the fill and lifts 1px, active settles to scale 0.98, focus-visible draws a 2px focus outline offset 2px (paper on ink bands), disabled sits at 48% opacity; reduced motion keeps colour changes only
- Inputs: none on these pages
- Tables: none on these pages
- Overlays: none on these pages
- Empty / loading / error: static product pages do not fetch data; the existing app error boundary handles runtime failures
- Focus ring: visible accent outline with offset on every focusable element (a base `:focus-visible` rule); components restyle it, none remove it
- Buttons never wrap: labels stay on one line at every width
- Form errors name the problem and the fix, with separate messages for an empty field and an invalid one

## Motion

- Duration scale: fast 150ms, normal 280ms, slow 520ms
- Easing: existing `--ease-out` and `--ease-in-out` tokens
- What animates: transform and opacity only | reduced-motion: CSS motion stops and content remains visible
- Signature motion: diagram nodes drift or connect slowly to explain relationships, not to decorate empty space

## Iconography

- Set: Lucide, used as a restrained supporting language | grid: 24px | stroke: default consistent stroke | caps/joins: library defaults | radius match: icons sit inside 12px surfaces only when the icon carries a real label

## Imagery and illustration

- Mode: product logos plus hand-built CSS diagrams based on each product's real audience and workflow
- Rules: use real local assets, keep diagrams legible without color, and give decorative elements `aria-hidden`
- Avoid: stock people, stock space photography, glassmorphism, and one diagram reused for every product. Planets, nebulae and stars come only from `scripts/space-art`, in the brand blues
- Text-over-image contrast: copy sits on paper or ink surfaces with AA contrast

## Dark mode (if in scope)

- Base bg: not in scope
- Accent: not in scope
- Border: not in scope

## Accessibility

- Contrast: preserve existing AA token relationships
- Focus: every link has a visible focus state
- Keyboard: pages use native links and no pointer-only controls
- Targets: buttons and links meet the existing CTA sizing, 44px preferred
- Color independence: labels and text explain every product status and diagram relationship
- Reduced motion: CSS motion is disabled by `prefers-reduced-motion`; scroll reveals keep content visible on the server

## Tokens (source of truth)

```css
:root {
  --font-display: var(--font-poppins), system-ui, sans-serif;
  --font-body: var(--font-inter), system-ui, sans-serif;
  --color-paper: oklch(99.2% 0.006 240);
  --color-paper-2: oklch(100% 0 0);
  --color-ink: oklch(24% 0.04 260);
  --color-ink-muted: oklch(35% 0.02 260);
  --color-rule: oklch(91% 0.012 240);
  --color-accent: oklch(52% 0.16 240);
  --dur-fast: 150ms;
  --dur-base: 280ms;
  --dur-slow: 520ms;
}
```

- Adapter: Tailwind v4 with CSS custom properties and `@theme`

## Cards and surfaces

- Cards/surfaces: use a paper surface with either a quiet border or soft elevation, 12px radius, and 24px to 32px internal padding
- Nesting: avoid cards inside cards; diagrams may use one enclosing frame with flat internal labels

## Slop audit

- Date: 2026-09-04 | Result: fixed the generic product-page hero and navigation pattern
- Notes: removed the redundant hero kicker and logo lockup, widened the reading rail, replaced the shared orbit illustration with product-specific diagrams, kept headings sentence case, removed decorative-only glow treatment, and kept motion subordinate to meaning. Static routes remain RSC-first with client behavior confined to leaf animation components. A rendered browser audit is still required for final responsive and contrast verification.

## Changelog

- 2027-01-02: polish pass. Hero client names link to the clients' sites; story film autoplays without controls; artwork re-rendered sharper and lighter (AVIF, 2x star tiles, 1080p AV1 film); tinted shadows, eased gradients and grain; self-hosted Inter with a slashed zero; planets kept off text; specific form and error-page messages; social cards for the four products and matching previews on legal pages.
- 2027-01-02: space theme. Dark deep-space palette, fixed parallax backdrop, planet horizon and ambient film in the hero, generated planets behind sections, sliding banners, stronger scroll effects with a fallback script, and dark social cards. Applied to the homepage, service pages and product pages.
- 2027-01-02: homepage and service pages redesigned around the orbit idea. New hero scene, story band with film, mission and vision, per-service illustrations, merged process and pricing timeline, merged integrations section, founders moved into About, phone action bar, compact consent banner on phones. Removed the hero photo, the Lottie animations, the pinned services scroll, and the logo marquees.
- 2026-10-31: unified buttons into one `.btn-*` system with softer shadows, inverse, ghost, icon, and link variants, and removed the hero glass outline button.
- 2026-09-04: established the editorial utility direction for Worknet, GemFort, and Hermade detail pages and documented the product-specific diagram rule.
