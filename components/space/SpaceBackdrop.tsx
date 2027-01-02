import { preload } from 'react-dom';

/**
 * The deep-space scene fixed behind a `.space-theme` page: nebulae, three
 * layers of stars, and the orbit rings from the logo. Each layer travels a
 * different distance as the page scrolls, which is what gives the depth
 * (`.space-bg` in app/space.css). Decorative, so hidden from assistive tech.
 */
export function SpaceBackdrop() {
  // The nebula at the top of the page is the largest thing painted at load and
  // is referenced only from CSS, so announce it in the document head.
  // Browsers without AVIF skip this hint and take the WebP named in the CSS.
  preload('/space/nebula-b.avif', { as: 'image', type: 'image/avif', fetchPriority: 'high' });

  return (
    <div className='space-bg' aria-hidden>
      <div className='space-bg__nebula space-bg__nebula--a' />
      <div className='space-bg__nebula space-bg__nebula--b' />
      <div className='space-bg__nebula space-bg__nebula--c' />
      <div className='space-bg__layer space-bg__stars--far' />
      <div className='space-bg__layer space-bg__stars--mid' />
      <div className='space-bg__layer space-bg__stars--near' />
      <svg className='space-bg__rings' viewBox='0 0 1000 1000'>
        <circle cx='500' cy='500' r='180' />
        <circle cx='500' cy='500' r='300' />
        <circle cx='500' cy='500' r='420' />
        <circle cx='500' cy='500' r='495' />
        <circle className='space-bg__ring-dot' cx='800' cy='500' r='5' />
        <circle className='space-bg__ring-dot' cx='203' cy='203' r='4' />
      </svg>
    </div>
  );
}
