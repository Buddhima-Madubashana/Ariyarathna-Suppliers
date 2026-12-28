import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface MaterialTransitionProps {
  variant: 'sand-dissolve' | 'water-wipe' | 'quarry-cut';
  from: 'dark' | 'light';
  to: 'dark' | 'light';
  reducedMotion?: boolean;
}

export const MaterialTransition: React.FC<MaterialTransitionProps> = ({
  variant,
  from,
  to,
  reducedMotion = false,
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const fromColor = from === 'dark' ? '#141312' : '#F4F0E8';
  const toColor = to === 'dark' ? '#141312' : '#F4F0E8';

  useEffect(() => {
    if (reducedMotion || !wrapRef.current) return;
    const el = wrapRef.current;

    const ctx = gsap.context(() => {
      const waveA = el.querySelector('[data-wave="a"]');
      const waveB = el.querySelector('[data-wave="b"]');
      if (waveA) {
        gsap.fromTo(
          waveA,
          { xPercent: -4 },
          {
            xPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }
      if (waveB) {
        gsap.fromTo(
          waveB,
          { xPercent: 4 },
          {
            xPercent: -4,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }
    }, wrapRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  if (variant === 'sand-dissolve') {
    return (
      <div
        ref={wrapRef}
        aria-hidden="true"
        data-transition="sand-dissolve"
        className="relative w-full h-16 sm:h-24 overflow-hidden select-none"
        style={{ backgroundColor: fromColor }}
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute inset-0 w-[112%] -left-[6%] h-full"
        >
          <path
            data-wave="a"
            d="M0,44 C260,88 520,16 840,56 C1090,86 1280,26 1440,48 L1440,120 L0,120 Z"
            fill="#D9B98A"
            fillOpacity="0.24"
          />
          <path
            data-wave="b"
            d="M0,66 C340,24 620,96 980,58 C1200,34 1340,70 1440,58 L1440,120 L0,120 Z"
            fill="#D9B98A"
            fillOpacity="0.42"
          />
          <path
            d="M0,84 C320,56 680,108 1060,72 C1260,52 1380,84 1440,78 L1440,120 L0,120 Z"
            fill={toColor}
          />
        </svg>
      </div>
    );
  }

  if (variant === 'water-wipe') {
    return (
      <div
        ref={wrapRef}
        aria-hidden="true"
        data-transition="water-wipe"
        className="relative w-full h-16 sm:h-24 overflow-hidden select-none"
        style={{ backgroundColor: fromColor }}
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute inset-0 w-[112%] -left-[6%] h-full"
        >
          <path
            data-wave="a"
            d="M0,26 Q360,92 720,48 T1440,38 L1440,120 L0,120 Z"
            fill="#2FA7A0"
            fillOpacity="0.24"
          />
          <path
            data-wave="b"
            d="M0,54 Q420,104 820,60 T1440,62 L1440,120 L0,120 Z"
            fill="#2FA7A0"
            fillOpacity="0.48"
          />
          <path
            d="M0,78 Q380,116 780,78 T1440,80 L1440,120 L0,120 Z"
            fill={toColor}
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      data-transition="quarry-cut"
      className="relative w-full h-10 sm:h-14 overflow-hidden select-none"
      style={{ backgroundColor: fromColor }}
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <polygon points="0,80 0,48 520,48 580,22 1440,22 1440,80" fill={toColor} />
        <polyline
          points="0,48 520,48 580,22 1440,22"
          fill="none"
          stroke="#D9B98A"
          strokeOpacity="0.48"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
};
