import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import { siteContent, type QuoteCategory } from '../data/siteContent';
import { EditorialReveal } from './EditorialReveal';

interface DecorativeStonesSectionProps {
  onQuoteStones: (category: QuoteCategory) => void;
  reducedMotion?: boolean;
}

interface Pebble {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rx: number;
  ry: number;
  r: number;
  angle: number;
  angVel: number;
  baseColor: string;
  highlightColor: string;
  shadowColor: string;
  speckleSeed: number;
}

const STONE_SWATCHES = [
  { base: '#6F6D68', hi: '#A09C94', shadow: '#2E2D2A' },
  { base: '#B59B78', hi: '#DFC7A6', shadow: '#5C4B36' },
  { base: '#484947', hi: '#7B7D79', shadow: '#1D1E1D' },
  { base: '#8F8B82', hi: '#C2BDB3', shadow: '#45433E' },
  { base: '#CBB594', hi: '#ECE0CA', shadow: '#71614A' },
  { base: '#595E5C', hi: '#8B9290', shadow: '#262928' },
  { base: '#967F64', hi: '#C6AF92', shadow: '#4B3E2E' },
];

function createPebbles(width: number, height: number, count: number, dropFromTop: boolean): Pebble[] {
  const pebbles: Pebble[] = [];
  const scale = width < 520 ? 0.78 : 1;

  for (let i = 0; i < count; i++) {
    const swatch = STONE_SWATCHES[i % STONE_SWATCHES.length];
    const rx = (22 + ((i * 13) % 20)) * scale;
    const ry = rx * (0.64 + ((i * 7) % 18) * 0.012);
    const r = (rx + ry) * 0.48;
    const colSpread = width * 0.86;
    const x = width * 0.07 + ((i + 0.5) / count) * colSpread + (Math.random() - 0.5) * 32;
    const y = dropFromTop
      ? -30 - (i % 6) * 44 - Math.random() * 60
      : height - ry - 12 - Math.floor(i / 8) * (ry * 1.45);

    pebbles.push({
      x: Math.max(rx + 8, Math.min(width - rx - 8, x)),
      y,
      vx: (Math.random() - 0.5) * 1.4,
      vy: dropFromTop ? 0.6 + Math.random() * 1.4 : 0,
      rx,
      ry,
      r,
      angle: ((i * 37) % 60 - 30) * (Math.PI / 180),
      angVel: (Math.random() - 0.5) * 0.03,
      baseColor: swatch.base,
      highlightColor: swatch.hi,
      shadowColor: swatch.shadow,
      speckleSeed: (i + 1) * 17,
    });
  }
  return pebbles;
}

function drawPebble(ctx: CanvasRenderingContext2D, p: Pebble) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle);

  // Soft ambient contact shadow
  ctx.beginPath();
  ctx.ellipse(2, 6, p.rx * 0.96, p.ry * 0.84, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(20, 19, 18, 0.2)';
  ctx.fill();

  // Natural smooth stone body
  const grad = ctx.createRadialGradient(
    -p.rx * 0.28,
    -p.ry * 0.3,
    p.ry * 0.12,
    0,
    0,
    p.rx * 1.08
  );
  grad.addColorStop(0, p.highlightColor);
  grad.addColorStop(0.65, p.baseColor);
  grad.addColorStop(1, p.shadowColor);

  ctx.beginPath();
  ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // Subtle wet river-stone sheen
  ctx.beginPath();
  ctx.ellipse(-p.rx * 0.26, -p.ry * 0.32, p.rx * 0.26, p.ry * 0.14, -0.25, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(244, 240, 232, 0.22)';
  ctx.fill();

  // Delicate mineral speckle band
  ctx.beginPath();
  ctx.moveTo(-p.rx * 0.55, p.ry * 0.12);
  ctx.quadraticCurveTo(0, -p.ry * 0.08, p.rx * 0.52, p.ry * 0.18);
  ctx.strokeStyle = 'rgba(244, 240, 232, 0.14)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.restore();
}

export const DecorativeStonesSection: React.FC<DecorativeStonesSectionProps> = ({
  onQuoteStones,
  reducedMotion = false,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pebblesRef = useRef<Pebble[]>([]);
  const pointerRef = useRef<{ x: number; y: number; active: boolean; prevX: number; prevY: number }>({
    x: -999,
    y: -999,
    prevX: -999,
    prevY: -999,
    active: false,
  });
  const hasDroppedRef = useRef(false);
  const [isPaused, setIsPaused] = useState(reducedMotion);
  const pausedRef = useRef(reducedMotion);

  useEffect(() => {
    pausedRef.current = isPaused;
    containerRef.current?.dispatchEvent(new Event('pebble-sync'));
  }, [isPaused]);

  const resetPebbles = useCallback((drop: boolean) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.clientWidth || 800;
    const height = canvas.clientHeight || 300;
    const count = width < 520 ? 20 : 32;
    pebblesRef.current = createPebbles(width, height, count, drop);
    hasDroppedRef.current = true;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth || 800;
    let height = container.clientHeight || 300;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let visible = false;
    let contentSkipped = false;
    let rafId = 0;

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      const pebbles = pebblesRef.current;
      for (let i = 0; i < pebbles.length; i++) {
        drawPebble(ctx, pebbles[i]);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const shouldRun = () =>
      visible && !contentSkipped && !pausedRef.current && !document.hidden;

    const startLoop = () => {
      if (rafId || !shouldRun()) return;
      rafId = requestAnimationFrame(step);
    };

    const resize = () => {
      width = container.clientWidth || 800;
      height = container.clientHeight || 300;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!pebblesRef.current.length) {
        const count = width < 520 ? 20 : 32;
        pebblesRef.current = createPebbles(width, height, count, !reducedMotion);
      } else {
        // Clamp existing pebbles inside new width
        for (const p of pebblesRef.current) {
          p.x = Math.max(p.rx + 4, Math.min(width - p.rx - 4, p.x));
          p.y = Math.min(height - p.ry - 4, p.y);
        }
      }
      renderStatic();
    };

    const step = () => {
      rafId = 0;
      if (!shouldRun()) return;

      ctx.clearRect(0, 0, width, height);
      const pebbles = pebblesRef.current;

      const gravity = 0.24;
      const damping = 0.96;
      const ptr = pointerRef.current;
      const ptrVx = ptr.active ? (ptr.x - ptr.prevX) * 0.35 : 0;
      const ptrVy = ptr.active ? (ptr.y - ptr.prevY) * 0.35 : 0;
      ptr.prevX = ptr.x;
      ptr.prevY = ptr.y;

      // Integrate gravity + pointer push
      for (let i = 0; i < pebbles.length; i++) {
        const p = pebbles[i];
        p.vy += gravity;

        if (ptr.active) {
          const dx = p.x - ptr.x;
          const dy = p.y - ptr.y;
          const distSq = dx * dx + dy * dy;
          const radius = p.r + 64;
          if (distSq < radius * radius && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / radius) * 1.45;
            p.vx += (dx / dist) * force + ptrVx * 0.22;
            p.vy += (dy / dist) * force + ptrVy * 0.22 - 0.18;
            p.angVel += (dx > 0 ? 1 : -1) * force * 0.015;
          }
        }

        p.vx *= damping;
        p.vy *= 0.985;
        p.angVel *= 0.92;

        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.angVel;

        // Floor & walls
        const floorY = height - p.ry - 6;
        if (p.y > floorY) {
          p.y = floorY;
          if (Math.abs(p.vy) > 1.2) {
            p.vy *= -0.24;
          } else {
            p.vy = 0;
          }
          p.vx *= 0.88;
        }
        if (p.x < p.rx + 4) {
          p.x = p.rx + 4;
          p.vx = Math.abs(p.vx) * 0.35;
        } else if (p.x > width - p.rx - 4) {
          p.x = width - p.rx - 4;
          p.vx = -Math.abs(p.vx) * 0.35;
        }
      }

      // Soft pebble-to-pebble separation (2 solver passes for crisp stacking)
      for (let iter = 0; iter < 2; iter++) {
        for (let i = 0; i < pebbles.length; i++) {
          const a = pebbles[i];
          for (let j = i + 1; j < pebbles.length; j++) {
            const b = pebbles[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const minDist = a.r + b.r;
            const distSq = dx * dx + dy * dy;
            if (distSq < minDist * minDist && distSq > 0.001) {
              const dist = Math.sqrt(distSq);
              const overlap = (minDist - dist) * 0.48;
              const nx = dx / dist;
              const ny = dy / dist;

              a.x -= nx * overlap;
              a.y -= ny * overlap;
              b.x += nx * overlap;
              b.y += ny * overlap;

              // Damp relative normal velocity
              const rvx = b.vx - a.vx;
              const rvy = b.vy - a.vy;
              const velAlongNormal = rvx * nx + rvy * ny;
              if (velAlongNormal < 0) {
                const impulse = velAlongNormal * 0.38;
                a.vx += impulse * nx;
                a.vy += impulse * ny;
                b.vx -= impulse * nx;
                b.vy -= impulse * ny;
              }
            }
          }
        }
      }

      for (let i = 0; i < pebbles.length; i++) {
        drawPebble(ctx, pebbles[i]);
      }

      rafId = requestAnimationFrame(step);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onVisibilityChange = () => {
      if (shouldRun()) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // Pause canvas simulation when browser skips rendering via content-visibility: auto
    const onContentVisibility = (event: Event) => {
      contentSkipped = Boolean((event as Event & { skipped?: boolean }).skipped);
      if (contentSkipped) {
        stopLoop();
      } else if (shouldRun()) {
        renderStatic();
        startLoop();
      }
    };
    container.addEventListener('contentvisibilityautostatechange', onContentVisibility);

    // Pause animation completely while off-screen; resume only when visible
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
        if (visible) {
          if (!hasDroppedRef.current && !reducedMotion) {
            resetPebbles(true);
          }
          renderStatic();
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05, rootMargin: '120px 0px' }
    );
    observer.observe(container);

    // Expose resume trigger when user clicks Pause/Resume or Drop stones
    const onPauseSync = () => {
      if (shouldRun()) startLoop();
      else stopLoop();
    };
    container.addEventListener('pebble-sync', onPauseSync);

    return () => {
      stopLoop();
      observer.disconnect();
      container.removeEventListener('contentvisibilityautostatechange', onContentVisibility);
      container.removeEventListener('pebble-sync', onPauseSync);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion, resetPebbles]);

  const updatePointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (!pointerRef.current.active) {
      pointerRef.current.prevX = x;
      pointerRef.current.prevY = y;
    }
    pointerRef.current.x = x;
    pointerRef.current.y = y;
    pointerRef.current.active = true;
  };

  const clearPointer = () => {
    pointerRef.current.active = false;
  };

  return (
    <section
      id="decorative-stones"
      aria-labelledby="decorative-stones-heading"
      className="relative bg-[#EAE3D5] text-[#141312] py-28 sm:py-36 lg:py-44 border-t border-[#141312]/12"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="mb-14 sm:mb-16">
          <EditorialReveal reducedMotion={reducedMotion} as="header" className="max-w-5xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8F6B36] font-medium mb-6 sm:mb-8">
              {siteContent.decorativePlayground.eyebrow}
            </p>
            <h2 id="decorative-stones-heading" className="editorial-statement text-[#141312]">
              River Pebbles &amp;{' '}
              <span className="text-[#8F6B36]">Garden</span>{' '}
              Stones.
            </h2>
          </EditorialReveal>

          <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <EditorialReveal
              as="p"
              reducedMotion={reducedMotion}
              delayMs={80}
              className="lg:col-span-8 editorial-lead text-[#3A3834] max-w-[44ch]"
            >
              {siteContent.decorativePlayground.body}
            </EditorialReveal>

            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onQuoteStones('Decorative Stones')}
                className="inline-flex items-center gap-2.5 rounded-[4px] bg-[#141312] px-6 py-4 text-sm font-bold uppercase tracking-[0.06em] text-[#F4F0E8] hover:bg-[#1C7570] transition-colors cursor-pointer"
              >
                <span>{siteContent.decorativePlayground.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 text-[#D9B98A]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll-Safe Interactive 2D Pebble Physics Tray */}
        <div className="relative rounded-[4px] border border-[#141312]/16 bg-gradient-to-b from-[#DFD5C3] via-[#D8CCB6] to-[#CEBFA6] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-[#141312]/12 bg-[#F4F0E8]/75">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#52504C] hidden sm:inline">
                {siteContent.decorativePlayground.hintDesktop}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#52504C] sm:hidden">
                {siteContent.decorativePlayground.hintMobile}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#141312]/20 bg-[#F4F0E8] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#141312] hover:bg-[#141312] hover:text-[#F4F0E8] transition-colors cursor-pointer"
                >
                  {isPaused ? (
                    <>
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Resume</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setIsPaused(false);
                  resetPebbles(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#141312]/20 bg-[#F4F0E8] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#141312] hover:bg-[#141312] hover:text-[#F4F0E8] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Drop stones</span>
              </button>
            </div>
          </div>

          <div
            ref={containerRef}
            style={{
              contentVisibility: 'auto',
              containIntrinsicSize: 'auto none 320px',
            }}
            className="relative h-[260px] sm:h-[320px] w-full select-none"
          >
            <canvas
              ref={canvasRef}
              onPointerMove={updatePointer}
              onPointerDown={updatePointer}
              onPointerUp={clearPointer}
              onPointerLeave={clearPointer}
              onPointerCancel={clearPointer}
              style={{ touchAction: 'pan-y' }}
              role="img"
              aria-label="Interactive illustrative tray of smooth river pebbles that drop and respond gently to pointer movement"
              className="block w-full h-full cursor-grab active:cursor-grabbing"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
