'use client';

import { useEffect, useRef } from 'react';

import { STORY_VIDEO } from '@/lib/home-content';

/**
 * The short story film. It is silent with its captions on screen, so it is
 * muted by definition and has a text version below it.
 *
 * Nothing downloads until the player nears the viewport: `preload="none"`
 * everywhere, plus `loading="lazy"` where the browser supports it on video.
 * It then plays only while at least half of it is visible, never under
 * reduced motion, and never again after the visitor pauses it themselves.
 */
export function StoryVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // True until the visitor pauses the film themselves.
    let mayAutoplay = true;
    let pausedByScroll = false;

    const onPause = () => {
      if (!pausedByScroll && !video.ended) mayAutoplay = false;
    };
    const onPlay = () => {
      mayAutoplay = true;
    };
    video.addEventListener('pause', onPause);
    video.addEventListener('play', onPlay);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          pausedByScroll = false;
          if (mayAutoplay) video.play().catch(() => {});
        } else if (!video.paused) {
          pausedByScroll = true;
          video.pause();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
      video.removeEventListener('pause', onPause);
      video.removeEventListener('play', onPlay);
    };
  }, []);

  return (
    <figure className='min-w-0'>
      <video
        ref={videoRef}
        className='story-video block h-auto w-full rounded-2xl border border-[var(--color-rule-ink)] bg-[var(--color-ink-band-2)] shadow-[0_24px_60px_oklch(0%_0_0_/_0.35)]'
        width={STORY_VIDEO.width}
        height={STORY_VIDEO.height}
        poster={STORY_VIDEO.poster}
        preload='none'
        controls
        muted
        loop
        playsInline
        aria-label={STORY_VIDEO.name}
        aria-describedby='story-video-text'
        // Not in React's types yet: lazy loading for media elements.
        {...({ loading: 'lazy' } as object)}>
        <source src={STORY_VIDEO.mp4} type='video/mp4' />
      </video>
      <figcaption
        id='story-video-text'
        className='mt-3 text-[length:var(--text-sm)] text-[var(--color-on-ink-muted)]'>
        <details className='group'>
          <summary className='w-fit cursor-pointer rounded-md py-1 font-semibold underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-on-ink)]'>
            A {STORY_VIDEO.durationSeconds}-second film with no sound. Read what it says
          </summary>
          <ol className='mt-2 list-decimal space-y-1 pl-5 leading-relaxed'>
            {STORY_VIDEO.captions.map((caption) => (
              <li key={caption}>{caption}</li>
            ))}
          </ol>
        </details>
      </figcaption>
    </figure>
  );
}
