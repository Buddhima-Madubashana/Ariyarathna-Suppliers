import React, { useEffect, useRef, useState } from 'react';

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  reducedMotion?: boolean;
  as?: 'div' | 'p' | 'h2' | 'header' | 'article';
  id?: string;
  delayMs?: number;
}

function supportsViewTimeline(): boolean {
  if (typeof window === 'undefined' || typeof CSS === 'undefined' || typeof CSS.supports !== 'function') {
    return false;
  }
  return CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
}

/**
 * Gently reveals editorial text blocks on scroll.
 * Uses native CSS Scroll-Driven Animations where supported, with an
 * IntersectionObserver fallback for older browsers, and renders immediately
 * in the final visible state when reduced motion is preferred.
 */
export const EditorialReveal: React.FC<EditorialRevealProps> = ({
  children,
  className = '',
  reducedMotion = false,
  as = 'div',
  id,
  delayMs = 0,
}) => {
  const ref = useRef<HTMLElement | null>(null);
  const [mode] = useState<'static' | 'native' | 'observer'>(() => {
    if (reducedMotion) return 'static';
    return supportsViewTimeline() ? 'native' : 'observer';
  });
  const [revealed, setRevealed] = useState(reducedMotion || mode !== 'observer');

  useEffect(() => {
    if (reducedMotion || mode !== 'observer') {
      setRevealed(true);
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mode, reducedMotion]);

  const Component = as;
  const activeMode = reducedMotion ? 'static' : mode;

  return (
    <Component
      ref={ref as never}
      id={id}
      data-reveal-mode={activeMode === 'static' ? undefined : activeMode}
      data-revealed={activeMode === 'observer' ? (revealed ? 'true' : 'false') : undefined}
      style={
        activeMode === 'observer' && delayMs > 0
          ? { transitionDelay: `${delayMs}ms` }
          : undefined
      }
      className={`editorial-reveal ${className}`.trim()}
    >
      {children}
    </Component>
  );
};
