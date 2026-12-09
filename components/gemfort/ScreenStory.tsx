'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { GEMFORT_SCREENS } from '@/lib/gemfort-content';
import { cn } from '@/lib/utils';

/**
 * The app told in its own screens. On wide screens the screenshot stays pinned
 * beside the text and changes as each chapter reaches the middle of the
 * viewport; on phones every chapter carries its own screenshot. Without
 * script, the first screen shows and every chapter is readable.
 */
export function ScreenStory() {
  const [active, setActive] = useState(0);
  const chapters = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    chapters.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className='relative grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-20'>
      <ol className='relative'>
        {/* Progress rail for the chapters. */}
        <div className='absolute top-2 bottom-2 left-[1.125rem] hidden w-px bg-[var(--gf-line)] lg:block' aria-hidden>
          <div
            className='w-px bg-[var(--gf-sapphire)] transition-[height] duration-700 ease-[var(--ease-out)] motion-reduce:transition-none'
            style={{ height: `${((active + 1) / GEMFORT_SCREENS.length) * 100}%` }}
          />
        </div>
        {GEMFORT_SCREENS.map((screen, index) => (
          <li
            key={screen.id}
            ref={(el) => {
              chapters.current[index] = el;
            }}
            data-index={index}
            className='relative flex flex-col justify-center py-10 lg:min-h-[80vh] lg:py-0 lg:pl-16'>
            <span
              className={cn(
                'absolute top-1/2 left-0 hidden size-9 -translate-y-1/2 items-center justify-center rounded-full border text-sm font-semibold transition-colors duration-500 lg:flex',
                index <= active
                  ? 'border-[var(--gf-sapphire)] bg-[var(--gf-sapphire-deep)] text-[var(--gf-ink)]'
                  : 'border-[var(--gf-line-strong)] bg-[var(--gf-ground)] text-[var(--gf-ink-subtle)]',
              )}
              aria-hidden>
              {index + 1}
            </span>
            {/* The active chapter is lit; the others step down to a quieter
                colour that still meets text contrast (not an opacity fade). */}
            <div>
              <p
                className={cn(
                  'text-sm font-semibold transition-colors duration-500 motion-reduce:transition-none',
                  index === active ? 'text-[var(--gf-sapphire)]' : 'text-[var(--gf-sapphire)] lg:text-[var(--gf-ink-subtle)]',
                )}>
                {screen.caption}
              </p>
              <h3
                className={cn(
                  'mt-3 font-[family-name:var(--font-display)] text-[length:var(--text-3xl)] font-bold leading-tight tracking-tight transition-colors duration-500 motion-reduce:transition-none',
                  index === active ? 'text-[var(--gf-ink)]' : 'text-[var(--gf-ink)] lg:text-[var(--gf-ink-subtle)]',
                )}>
                {screen.title}
              </h3>
              <p
                className={cn(
                  'mt-4 max-w-lg text-[length:var(--text-lg)] leading-relaxed transition-colors duration-500 motion-reduce:transition-none',
                  index === active ? 'text-[var(--gf-ink-muted)]' : 'text-[var(--gf-ink-muted)] lg:text-[var(--gf-ink-subtle)]',
                )}>
                {screen.body}
              </p>
            </div>
            <Image
              src={screen.srcSmall}
              alt={screen.alt}
              width={540}
              height={960}
              sizes='19rem'
              className='gf-screen mx-auto mt-10 w-full max-w-[19rem] lg:hidden'
            />
          </li>
        ))}
      </ol>

      <div className='hidden lg:block'>
        <div className='sticky top-[calc(50vh-21rem)] mx-auto h-[42rem] max-w-[23.5rem]'>
          <div className='gf-glow -inset-10 bg-[var(--gf-sapphire-glow)] opacity-40' aria-hidden />
          {GEMFORT_SCREENS.map((screen, index) => (
            <Image
              key={screen.id}
              src={screen.src}
              alt={index === active ? screen.alt : ''}
              aria-hidden={index !== active}
              width={1080}
              height={1920}
              sizes='376px'
              className={cn(
                'gf-screen absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-out)] motion-reduce:transition-none',
                index === active ? 'scale-100 opacity-100' : 'scale-95 opacity-0',
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
