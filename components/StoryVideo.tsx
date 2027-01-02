'use client';

import { Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { STORY_VIDEO } from '@/lib/home-content';

/**
 * The short story film. It is silent with its captions on screen, so it is
 * muted by definition and has a text version below it.
 *
 * It plays by itself, with no player controls on show: it starts when a
 * quarter of it is on screen, loops, and stops while it is off screen. The
 * film is also a button, so a click, a tap, or Enter pauses and resumes it
 * (WCAG 2.2.2). A play mark appears only when it will not start on its own:
 * after the visitor pauses it, under reduced motion, or when the browser
 * refuses to autoplay.
 *
 * Nothing downloads until the player nears the viewport: `preload="none"`
 * everywhere, plus `loading="lazy"` where the browser supports it on video.
 */
export function StoryVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  // False once the visitor pauses the film, and under reduced motion until
  // they start it themselves.
  const mayAutoplay = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [waitingForVisitor, setWaitingForVisitor] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Under reduced motion the play mark is shown by CSS (app/home.css).
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) mayAutoplay.current = false;

    const onPlay = () => {
      setPlaying(true);
      setWaitingForVisitor(false);
    };
    const onPause = () => setPlaying(false);
    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (mayAutoplay.current) video.play().catch(() => setWaitingForVisitor(true));
      },
      { threshold: 0.25 },
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
    };
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      mayAutoplay.current = true;
      video.play().catch(() => setWaitingForVisitor(true));
    } else {
      mayAutoplay.current = false;
      video.pause();
      setWaitingForVisitor(true);
    }
  };

  return (
    <figure className='min-w-0'>
      <button
        type='button'
        onClick={toggle}
        aria-label={`${playing ? 'Pause' : 'Play'} the film: ${STORY_VIDEO.name}`}
        aria-describedby='story-video-text'
        data-playing={playing}
        className='story-video'>
        <video
          ref={videoRef}
          width={STORY_VIDEO.width}
          height={STORY_VIDEO.height}
          poster={STORY_VIDEO.poster}
          preload='none'
          muted
          loop
          playsInline
          disablePictureInPicture
          tabIndex={-1}
          aria-hidden
          // Not in React's types yet: lazy loading for media elements.
          {...({ loading: 'lazy' } as object)}>
          <source src={STORY_VIDEO.mp4} type='video/mp4' />
        </video>
        <span className='story-video__play' data-show={waitingForVisitor && !playing} aria-hidden>
          <Play className='size-6 translate-x-0.5' fill='currentColor' />
        </span>
      </button>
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
