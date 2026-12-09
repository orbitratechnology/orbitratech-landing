'use client';

import type { LottieRefCurrentProps } from 'lottie-react';
import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type RefObject,
  type CSSProperties,
} from 'react';

import { cn } from '@/lib/utils';

export type ServiceVisualId =
  | 'website'
  | 'mobile'
  | 'transform'
  | 'ecommerce';

type ServiceVisualProps = {
  id: ServiceVisualId;
  className?: string;
  variant?: 'compact' | 'showcase';
  serviceIndex?: number;
};

type LottieConfig = {
  // Animations are large (up to ~1 MB), so each one, and the Lottie player,
  // is fetched only when its visual nears the viewport.
  load: () => Promise<{ default: object }>;
  scale?: number;
};

const SERVICE_LOTTIES: Record<ServiceVisualId, LottieConfig> = {
  website: { load: () => import('@/lottie/Website building.json'), scale: 1 },
  mobile: { load: () => import('@/lottie/Mobile App Showcase.json'), scale: 1 },
  transform: {
    load: () =>
      import('@/lottie/Bullhorn and social media icons for marketing.json'),
    scale: 0.96,
  },
  ecommerce: { load: () => import('@/lottie/Supermarket Cart.json'), scale: 0.98 },
};

type LoadedLottie = {
  Player: ComponentType<{
    lottieRef: RefObject<LottieRefCurrentProps | null>;
    animationData: object;
    loop: boolean;
    autoplay: boolean;
    'aria-hidden': boolean;
    className: string;
  }>;
  data: object;
};

function ServiceLottiePlayer({
  config,
  className,
  serviceIndex,
  variant = 'compact',
}: {
  config: LottieConfig;
  className?: string;
  serviceIndex?: number;
  variant?: 'compact' | 'showcase';
}) {
  const lottieRef = useRef<LottieRefCurrentProps>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState<LoadedLottie | null>(null);
  const { load } = config;

  // Fetch the player and animation once the visual is close to the viewport.
  // Hidden layouts (display: none) never intersect, so they never load.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        Promise.all([import('lottie-react'), load()]).then(([mod, json]) => {
          if (!cancelled) {
            setLoaded({
              Player: mod.default as LoadedLottie['Player'],
              data: json.default,
            });
          }
        });
      },
      { rootMargin: '200px 0px' },
    );

    observer.observe(container);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [load]);

  useEffect(() => {
    if (!loaded) return;
    const lottie = lottieRef.current;
    const container = containerRef.current;
    if (!lottie || !container) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (reducedMotion) {
      lottie.goToAndStop(0, true);
      return;
    }

    const play = () => lottie.goToAndPlay(0, true);
    const pause = () => lottie.pause();

    const syncFromStage = () => {
      const stage = container.closest('.services-stage');
      if (!stage || serviceIndex === undefined) return;

      const active = stage.getAttribute('data-active-service');
      if (active === String(serviceIndex)) play();
      else pause();
    };

    const stage = container.closest('.services-stage');
    if (stage && serviceIndex !== undefined) {
      syncFromStage();
      const observer = new MutationObserver(syncFromStage);
      observer.observe(stage, {
        attributes: true,
        attributeFilter: ['data-active-service'],
      });

      return () => observer.disconnect();
    }

    const section = container.closest(
      '.service-mobile-section, .service-visual-panel',
    );
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) play();
        else pause();
      },
      { threshold: 0.35, rootMargin: '0px 0px -10% 0px' },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [serviceIndex, loaded]);

  const { scale = 1 } = config;
  const showcaseScale =
    variant === 'showcase' ? scale : Math.min(scale, 0.92);

  return (
    <div
      ref={containerRef}
      className={cn('service-lottie h-full w-full', className)}
      data-service-index={serviceIndex}
      style={{ '--lottie-scale': showcaseScale } as CSSProperties}>
      {loaded ? (
        <loaded.Player
          lottieRef={lottieRef}
          animationData={loaded.data}
          loop
          autoplay={false}
          aria-hidden
          className='service-lottie__player h-full w-full'
        />
      ) : null}
    </div>
  );
}

export function ServiceVisual({
  id,
  className,
  variant = 'compact',
  serviceIndex,
}: ServiceVisualProps) {
  const config = SERVICE_LOTTIES[id];

  return (
    <div
      className={cn(
        'service-visual flex h-full w-full items-center justify-center',
        variant === 'showcase' && 'service-visual--showcase',
        className,
      )}>
      <ServiceLottiePlayer
        config={config}
        variant={variant}
        serviceIndex={serviceIndex}
      />
    </div>
  );
}
