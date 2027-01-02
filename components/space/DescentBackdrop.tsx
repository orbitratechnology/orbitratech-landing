import { preload } from 'react-dom';

/**
 * The homepage's backdrop: one slow descent from a night sky to a beach,
 * driven by the scroll position. The page opens on the stars and the Milky
 * Way; further down the horizon rises over a dark sea; at the foot of the page
 * the camera is low over wet sand, with palms at either side.
 *
 * Each layer is fixed behind the page and travels a different distance as it
 * scrolls, nearer things further (`.descent-bg` in app/descent.css). The
 * artwork is drawn by scripts/render-space-art.mjs. Decorative, so hidden
 * from assistive tech.
 */
export function DescentBackdrop() {
  // The Milky Way is the largest thing painted at load and is referenced only
  // from CSS, so announce it in the document head.
  preload('/space/descent-milkyway.avif', { as: 'image', type: 'image/avif', fetchPriority: 'high' });

  return (
    <div className='space-bg descent-bg' aria-hidden>
      <div className='space-bg__layer space-bg__stars--far' />
      <div className='space-bg__layer space-bg__stars--mid' />
      <div className='space-bg__layer space-bg__stars--near' />
      <div className='descent-bg__milkyway' />
      <div className='descent-bg__haze' />
      <div className='descent-bg__sea'>
        <div className='descent-bg__ripples' />
      </div>
      <div className='descent-bg__shore'>
        <div className='descent-bg__foam descent-bg__foam--a' />
        <div className='descent-bg__foam descent-bg__foam--b' />
      </div>
      <div className='descent-bg__palms'>
        <div className='descent-bg__palm descent-bg__palm--left' />
        <div className='descent-bg__palm descent-bg__palm--right' />
      </div>
    </div>
  );
}
