'use client';

import { useEffect } from 'react';

/**
 * Scroll effects for browsers without CSS scroll-driven animations (Safari
 * before 26, Firefox before 159). Where they are supported this does nothing:
 * the effects run in CSS, off the main thread.
 *
 * The fallback covers the two effects that carry the design: content rising
 * into view, and the backdrop's parallax. Everything else simply rests in its
 * finished state. Nothing is hidden until this script has run, so the page is
 * complete without JavaScript too.
 */
export function ScrollFx() {
  useEffect(() => {
    if (CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const root = document.documentElement;
    const backdrop = document.querySelector<HTMLElement>('.space-bg');
    const targets = document.querySelectorAll<HTMLElement>(
      '.space-theme .scroll-reveal, .space-theme .scroll-reveal-stagger > *',
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-inview');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );

    // Whatever is already on screen stays put; only the rest waits to rise.
    for (const target of targets) {
      if (target.getBoundingClientRect().top < window.innerHeight) target.classList.add('is-inview');
      else observer.observe(target);
    }
    root.classList.add('no-sda');

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      backdrop?.style.setProperty('--scroll-p', String(max > 0 ? window.scrollY / max : 0));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(frame);
      root.classList.remove('no-sda');
    };
  }, []);

  return null;
}
