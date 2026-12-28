import React, { useEffect, useRef, useState } from 'react';

interface PreloaderProps {
  progress: number;
  ready: boolean;
  disabled: boolean;
  onComplete?: () => void;
}

interface GrainParticle {
  x: number;
  y: number;
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  size: number;
  color: string;
  delay: number;
}

const PALETTE = ['#D9B98A', '#E7CEAA', '#B59261', '#8C8A85', '#F4F0E8', '#2FA7A0'];

export const Preloader: React.FC<PreloaderProps> = ({
  progress,
  ready,
  disabled,
  onComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(disabled);
  const [displayProgress, setDisplayProgress] = useState(progress);
  const completedRef = useRef(disabled);

  const finish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setExiting(true);
    window.setTimeout(() => {
      setHidden(true);
      onComplete?.();
    }, 320);
  };

  useEffect(() => {
    if (disabled) {
      setHidden(true);
      onComplete?.();
      return;
    }

    // Hard cap at 1.2s so preloader always completes quickly even on throttled CPUs
    const hardCap = window.setTimeout(() => {
      setDisplayProgress(100);
      finish();
    }, 1200);

    // Dismiss immediately if the user starts scrolling so preloader never competes with hero scroll
    const onEarlyScroll = () => {
      setDisplayProgress(100);
      finish();
    };
    window.addEventListener('wheel', onEarlyScroll, { passive: true, once: true });
    window.addEventListener('touchstart', onEarlyScroll, { passive: true, once: true });

    return () => {
      window.clearTimeout(hardCap);
      window.removeEventListener('wheel', onEarlyScroll);
      window.removeEventListener('touchstart', onEarlyScroll);
    };
  }, [disabled]);

  useEffect(() => {
    setDisplayProgress((prev) => Math.max(prev, progress));
  }, [progress]);

  useEffect(() => {
    if (disabled || !ready) return;
    // Allow brief settle time so grain coalescence completes gracefully
    const timer = window.setTimeout(() => {
      setDisplayProgress(100);
      finish();
    }, 280);
    return () => window.clearTimeout(timer);
  }, [ready, disabled]);

  useEffect(() => {
    if (disabled || hidden) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.min(window.innerWidth - 32, 760);
    const height = width < 460 ? 110 : 150;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    // Sample target pixel positions for "ARIYARATHNA" on an offscreen canvas
    const off = document.createElement('canvas');
    off.width = width;
    off.height = height;
    const octx = off.getContext('2d');
    if (!octx) return;

    const fontSize = width < 460 ? 54 : 88;
    octx.fillStyle = '#FFFFFF';
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.font = `800 ${fontSize}px "Barlow Condensed", "Arial Narrow", sans-serif`;
    octx.fillText('ARIYARATHNA', width / 2, height / 2);

    const imgData = octx.getImageData(0, 0, width, height).data;
    const step = width < 460 ? 4 : 5;
    const particles: GrainParticle[] = [];

    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const alpha = imgData[(y * width + x) * 4 + 3];
        if (alpha > 140) {
          const angle = Math.random() * Math.PI * 2;
          const dist = 70 + Math.random() * 190;
          const sx = x + Math.cos(angle) * dist;
          const sy = y + Math.sin(angle) * dist * 0.65 - 24;
          particles.push({
            x: sx,
            y: sy,
            sx,
            sy,
            tx: x,
            ty: y,
            size: 1.2 + Math.random() * 1.4,
            color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
            delay: Math.random() * 0.25,
          });
        }
      }
    }

    const startTime = performance.now();
    let rafId = 0;

    const render = (now: number) => {
      if (completedRef.current) return;
      if (document.hidden) {
        rafId = requestAnimationFrame(render);
        return;
      }
      const elapsed = (now - startTime) / 1000;
      const duration = 1.15;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const rawT = Math.max(0, Math.min(1, (elapsed - p.delay) / duration));
        // Cubic ease-out
        const ease = 1 - Math.pow(1 - rawT, 3);
        const cx = p.sx + (p.tx - p.sx) * ease;
        const cy = p.sy + (p.ty - p.sy) * ease;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.35 + ease * 0.65;
        ctx.fillRect(cx, cy, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      if (!completedRef.current && elapsed < duration + 0.35) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [disabled, hidden]);

  if (hidden) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Ariyarathna Suppliers & Construction"
      className={`fixed inset-0 z-[100] bg-[#141312] text-[#F4F0E8] flex flex-col items-center justify-center px-6 transition-opacity duration-400 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.24em] text-[#8C8A85] mb-3">
        From a single grain to a finished structure
      </p>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="max-w-full"
      />

      <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#D9B98A] mt-1">
        Suppliers &amp; Construction (Pvt) Ltd
      </p>

      {/* Real loading progress bar */}
      <div className="mt-8 w-full max-w-[280px]">
        <div className="flex items-center justify-between font-mono text-[11px] text-[#8C8A85] mb-2">
          <span>Preparing materials</span>
          <span className="text-[#2FA7A0]">{Math.min(100, displayProgress)}%</span>
        </div>
        <div className="h-[2px] w-full bg-[#2E2B27] overflow-hidden">
          <div
            className="h-full bg-[#D9B98A] transition-all duration-200"
            style={{ width: `${Math.min(100, displayProgress)}%` }}
          />
        </div>
      </div>

      {/* Immediately accessible Skip button */}
      <button
        type="button"
        data-preloader-skip
        onClick={finish}
        className="mt-7 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8C8A85] hover:text-[#F4F0E8] border border-[#2E2B27] hover:border-[#D9B98A]/50 rounded-[3px] px-4 py-2 transition-colors cursor-pointer"
      >
        Skip Intro
      </button>
    </div>
  );
};
