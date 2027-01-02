'use client';

import { useEffect, useRef } from 'react';

const FILM = '/space/hero-space.mp4';
const STILL = '/space/hero-space-poster.webp';
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

/**
 * The hero's ambient film: drifting stars and nebulae, with the odd shooting
 * star. The still (10 KB) is what every visitor gets first. The film itself
 * (0.4 MB) is fetched only after the page has finished loading, on screens
 * 768px and wider, when motion is welcome and data saving is off. It stops
 * while the hero is off screen and when the hero's pause control is on.
 */
export function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const welcome = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!welcome.matches || saveData) return;

    const pause = document.querySelector<HTMLInputElement>('.orbit-toggle input');
    let visible = true;
    let started = false;

    const sync = () => {
      if (!started) return;
      if (visible && !pause?.checked) video.play().catch(() => {});
      else video.pause();
    };

    const start = () => {
      started = true;
      video.src = FILM;
      sync();
    };

    let idle = 0;
    const whenIdle = () => {
      idle = window.setTimeout(start, 600);
    };
    if (document.readyState === 'complete') whenIdle();
    else window.addEventListener('load', whenIdle, { once: true });

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    pause?.addEventListener('change', sync);

    return () => {
      window.clearTimeout(idle);
      window.removeEventListener('load', whenIdle);
      observer.disconnect();
      pause?.removeEventListener('change', sync);
    };
  }, []);

  return (
    <div className='hero-media' aria-hidden>
      {/* Phones get the 1x1 placeholder and never download the still: the
          backdrop's own stars are sharper at that size. */}
      <picture>
        <source media='(min-width: 768px)' srcSet={STILL} />
        <img src={BLANK} alt='' width={1280} height={720} fetchPriority='high' decoding='async' />
      </picture>
      <video ref={videoRef} muted loop playsInline preload='none' tabIndex={-1} width={1280} height={720} />
    </div>
  );
}
