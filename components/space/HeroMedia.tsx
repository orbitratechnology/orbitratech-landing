'use client';

import { useEffect, useRef } from 'react';

// Best first: AV1 (a third smaller than the others at 1080p), then HEVC for
// Safari on hardware without AV1, then H.264 at 720p for everything else.
const FILMS = [
  ['/space/hero-space.av1.mp4', 'video/mp4; codecs="av01.0.08M.10"'],
  ['/space/hero-space.hevc.mp4', 'video/mp4; codecs="hvc1.2.4.L120.B0"'],
  ['/space/hero-space.mp4', 'video/mp4; codecs="avc1.64001f"'],
] as const;
const STILL = '/space/hero-space-poster';
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

/**
 * The hero's ambient film: drifting stars and nebulae, with the odd shooting
 * star. The still (5 KB as AVIF) is what every visitor gets first. The film
 * itself (0.36 MB at 1080p) is fetched only after the page has finished
 * loading, on screens 768px and wider, when motion is welcome and data saving
 * is off. It fades in over the still once it is playing, and stops while the
 * hero is off screen and when the hero's pause control is on.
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
      const film = FILMS.find(([, type]) => video.canPlayType(type) === 'probably') ?? FILMS[FILMS.length - 1];
      started = true;
      video.src = film[0];
      sync();
    };
    // Shown (faded in by CSS) only once frames are really on screen.
    const reveal = () => video.setAttribute('data-playing', '');
    video.addEventListener('playing', reveal, { once: true });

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
      video.removeEventListener('playing', reveal);
      pause?.removeEventListener('change', sync);
    };
  }, []);

  return (
    <div className='hero-media' aria-hidden>
      {/* Phones get the 1x1 placeholder and never download the still: the
          backdrop's own stars are sharper at that size. */}
      <picture>
        <source media='(min-width: 768px)' type='image/avif' srcSet={`${STILL}.avif`} />
        <source media='(min-width: 768px)' srcSet={`${STILL}.webp`} />
        <img src={BLANK} alt='' width={1920} height={1080} fetchPriority='high' decoding='async' />
      </picture>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        disablePictureInPicture
        preload='none'
        tabIndex={-1}
        width={1920}
        height={1080}
      />
    </div>
  );
}
