import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowDownRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { siteContent, type QuoteCategory } from '../data/siteContent';
import type { DecodedFrameResult } from '../hooks/useFrameSequence';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onSelectCategory?: (category: QuoteCategory) => void;
  onScrollToY?: (y: number) => void;
  isMobile: boolean;
  disablePinnedMotion: boolean;
  totalFrames: number;
  setFocus: (frameIndex: number, direction: 1 | -1) => void;
  getDecodedFrame: (index: number) => ImageBitmap | null;
  getNearestDecodedFrame: (targetIndex: number) => DecodedFrameResult | null;
  subscribeFrameReady: (listener: (frameIndex: number) => void) => () => void;
}

interface CoverCrop {
  imgW: number;
  imgH: number;
  canvasW: number;
  canvasH: number;
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

function computeCoverCrop(
  imgW: number,
  imgH: number,
  canvasW: number,
  canvasH: number
): CoverCrop {
  const imgRatio = imgW / Math.max(1, imgH);
  const canvasRatio = canvasW / Math.max(1, canvasH);

  let sx = 0;
  let sy = 0;
  let sw = imgW;
  let sh = imgH;

  if (canvasRatio > imgRatio) {
    // Canvas is wider than source image: crop top/bottom of source
    sh = imgW / canvasRatio;
    sy = (imgH - sh) * 0.5;
  } else {
    // Canvas is taller than source image (e.g. portrait mobile): crop left/right of source
    sw = imgH * canvasRatio;
    sx = (imgW - sw) * 0.5;
  }

  return { imgW, imgH, canvasW, canvasH, sx, sy, sw, sh };
}

const SMOOTH_LAMBDA = 13; // Refresh-rate-independent exponential smoothing factor (1/s)
const CROSSFADE_DELTA_THRESHOLD = 1.25; // Crossfade adjacent frames when moving slowly
const CROSSFADE_STEPS = 40; // Quantize alpha to avoid micro-redraws

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectCategory,
  onScrollToY,
  isMobile,
  disablePinnedMotion,
  totalFrames,
  setFocus,
  getDecodedFrame,
  getNearestDecodedFrame,
  subscribeFrameReady,
}) => {
  const stages = siteContent.hero.stages;
  // Used ONLY when disablePinnedMotion is true (reduced-motion / Save-Data click fallback).
  // Never updated during scroll.
  const [staticStageIdx, setStaticStageIdx] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const pictureRef = useRef<HTMLPictureElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);
  const introOverlayRef = useRef<HTMLDivElement | null>(null);
  const stageBadgeRef = useRef<HTMLDivElement | null>(null);
  const stageBadgeIndexRef = useRef<HTMLSpanElement | null>(null);
  const stageBadgeTagRef = useRef<HTMLSpanElement | null>(null);
  const stageBadgeLabelRef = useRef<HTMLParagraphElement | null>(null);
  const stageBadgeLinkRef = useRef<HTMLAnchorElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const railStageIndexRef = useRef<HTMLSpanElement | null>(null);
  const railStageLabelRef = useRef<HTMLSpanElement | null>(null);
  const railStageLinkRef = useRef<HTMLAnchorElement | null>(null);
  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabNumberRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const activeStageIdxRef = useRef(0);
  const targetProgressRef = useRef(0);
  const displayProgressRef = useRef(0);
  const targetFrameRef = useRef(0);
  const displayFrameRef = useRef(0);
  const scrollDirRef = useRef<1 | -1>(1);
  const needsDrawRef = useRef(true);
  const canvasRevealedRef = useRef(false);
  const heroVisibleRef = useRef(true);
  const lastOverlayStateRef = useRef({
    scrimOpacity: -1,
    progressScale: -1,
    introOpacity: -1,
    introY: -999,
    introVisible: true,
    badgeOpacity: -1,
    badgeVisible: false,
  });
  const coverCropRef = useRef<CoverCrop | null>(null);
  const lastDrawStateRef = useRef({
    idx0: -1,
    idx1: -1,
    alphaStep: -1,
    w: 0,
    h: 0,
  });

  // Keep latest callbacks in refs so the single ticker and ScrollTrigger never tear down
  const frameApiRef = useRef({
    totalFrames,
    setFocus,
    getDecodedFrame,
    getNearestDecodedFrame,
  });
  frameApiRef.current = {
    totalFrames,
    setFocus,
    getDecodedFrame,
    getNearestDecodedFrame,
  };

  // Update DOM stage labels/tabs via refs (zero React re-renders during scroll)
  const syncStageDom = (nextStage: number) => {
    const prevStage = activeStageIdxRef.current;
    if (prevStage === nextStage) return;
    activeStageIdxRef.current = nextStage;

    const stage = stages[nextStage];
    if (stageBadgeIndexRef.current) {
      stageBadgeIndexRef.current.textContent = `Stage ${stage.index} / 05`;
    }
    if (stageBadgeTagRef.current) {
      stageBadgeTagRef.current.textContent = stage.shortTag;
    }
    if (stageBadgeLabelRef.current) {
      stageBadgeLabelRef.current.textContent = stage.label;
    }
    if (stageBadgeLinkRef.current) {
      stageBadgeLinkRef.current.setAttribute('href', stage.targetHref);
    }
    if (railStageIndexRef.current) {
      railStageIndexRef.current.textContent = `Stage ${stage.index}:`;
    }
    if (railStageLabelRef.current) {
      railStageLabelRef.current.textContent = stage.label;
    }
    if (railStageLinkRef.current) {
      railStageLinkRef.current.setAttribute('href', stage.targetHref);
    }

    const prevBtn = tabButtonRefs.current[prevStage];
    if (prevBtn) {
      prevBtn.setAttribute('aria-selected', 'false');
      prevBtn.dataset.active = 'false';
    }
    const prevNum = tabNumberRefs.current[prevStage];
    if (prevNum) {
      prevNum.dataset.active = 'false';
    }

    const nextBtn = tabButtonRefs.current[nextStage];
    if (nextBtn) {
      nextBtn.setAttribute('aria-selected', 'true');
      nextBtn.dataset.active = 'true';
    }
    const nextNum = tabNumberRefs.current[nextStage];
    if (nextNum) {
      nextNum.dataset.active = 'true';
    }
  };

  const syncScrollOverlays = (p: number) => {
    const cache = lastOverlayStateRef.current;

    if (scrimRef.current) {
      const scrimOpacity = Math.max(0.58, 1 - p * 0.45);
      if (Math.abs(scrimOpacity - cache.scrimOpacity) >= 0.004) {
        cache.scrimOpacity = scrimOpacity;
        scrimRef.current.style.opacity = scrimOpacity.toFixed(3);
      }
    }

    if (progressBarRef.current) {
      const scale = Math.max(0.04, Math.min(1, p));
      if (Math.abs(scale - cache.progressScale) >= 0.0015) {
        cache.progressScale = scale;
        progressBarRef.current.style.transform = `scaleX(${scale.toFixed(4)})`;
      }
    }

    if (introOverlayRef.current) {
      const introOpacity = p <= 0.1 ? 1 : Math.max(0, 1 - (p - 0.1) / 0.11);
      const introVisible = introOpacity > 0.005;
      if (introVisible !== cache.introVisible) {
        cache.introVisible = introVisible;
        introOverlayRef.current.style.visibility = introVisible ? 'visible' : 'hidden';
        introOverlayRef.current.style.pointerEvents = introVisible ? 'auto' : 'none';
      }
      if (introVisible || cache.introOpacity !== 0) {
        const clampedOp = introVisible ? introOpacity : 0;
        if (Math.abs(clampedOp - cache.introOpacity) >= 0.005) {
          cache.introOpacity = clampedOp;
          introOverlayRef.current.style.opacity = clampedOp.toFixed(3);
        }
        const translateY = -Math.min(28, p * 120);
        if (Math.abs(translateY - cache.introY) >= 0.25) {
          cache.introY = translateY;
          introOverlayRef.current.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
        }
      }
    }

    if (stageBadgeRef.current) {
      const badgeOpacity = p < 0.16 ? 0 : Math.min(1, (p - 0.16) / 0.08);
      const badgeVisible = badgeOpacity > 0.005;
      if (badgeVisible !== cache.badgeVisible) {
        cache.badgeVisible = badgeVisible;
        stageBadgeRef.current.style.visibility = badgeVisible ? 'visible' : 'hidden';
        stageBadgeRef.current.style.pointerEvents = badgeVisible ? 'auto' : 'none';
      }
      const clampedBadgeOp = badgeVisible ? badgeOpacity : 0;
      if (Math.abs(clampedBadgeOp - cache.badgeOpacity) >= 0.005) {
        cache.badgeOpacity = clampedBadgeOp;
        stageBadgeRef.current.style.opacity = clampedBadgeOp.toFixed(3);
      }
    }

    let nextStage = 0;
    for (let i = 0; i < stages.length; i++) {
      if (p >= stages[i].progressStart) {
        nextStage = i;
      }
    }
    syncStageDom(nextStage);
  };

  // Resize canvas ONLY on window resize, capping DPR at 1.5 and never exceeding source frame width
  useEffect(() => {
    if (disablePinnedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    ctxRef.current = canvas.getContext('2d', { alpha: false, desynchronized: true });

    const resizeCanvas = () => {
      const c = canvasRef.current;
      if (!c) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = c.getBoundingClientRect();
      const maxSourceDim = isMobile ? 900 : 1600;
      const scaledW = Math.max(1, rect.width * dpr);
      const scaledH = Math.max(1, rect.height * dpr);
      const maxDim = Math.max(scaledW, scaledH);
      const downscale = maxDim > maxSourceDim ? maxSourceDim / maxDim : 1;
      const targetW = Math.max(1, Math.floor(scaledW * downscale));
      const targetH = Math.max(1, Math.floor(scaledH * downscale));
      if (c.width !== targetW || c.height !== targetH) {
        c.width = targetW;
        c.height = targetH;
        coverCropRef.current = null;
        lastDrawStateRef.current.w = 0;
        needsDrawRef.current = true;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      ctxRef.current = null;
    };
  }, [disablePinnedMotion, isMobile]);

  // Mark canvas dirty whenever a newly decoded ImageBitmap lands in the window (zero React state)
  useEffect(() => {
    if (disablePinnedMotion) return;
    return subscribeFrameReady((decodedIdx) => {
      const dist = Math.abs(decodedIdx - displayFrameRef.current);
      if (dist <= 8 || !canvasRevealedRef.current) {
        needsDrawRef.current = true;
      }
    });
  }, [disablePinnedMotion, subscribeFrameReady]);

  // Track hero viewport visibility so hero ticker work pauses when scrolled off screen
  useEffect(() => {
    if (disablePinnedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        heroVisibleRef.current = visible;
        if (visible) {
          needsDrawRef.current = true;
        }
      },
      { rootMargin: '200px 0px' }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [disablePinnedMotion]);

  // Unified GSAP ScrollTrigger + single gsap.ticker interpolation & canvas render loop
  useEffect(() => {
    if (disablePinnedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const drawBitmapCover = (
      ctx: CanvasRenderingContext2D,
      bmp: ImageBitmap,
      cw: number,
      ch: number
    ) => {
      let crop = coverCropRef.current;
      if (
        !crop ||
        crop.imgW !== bmp.width ||
        crop.imgH !== bmp.height ||
        crop.canvasW !== cw ||
        crop.canvasH !== ch
      ) {
        crop = computeCoverCrop(bmp.width, bmp.height, cw, ch);
        coverCropRef.current = crop;
      }
      ctx.drawImage(bmp, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, cw, ch);
    };

    const renderFrame = (frameValue: number, allowCrossfade: boolean) => {
      const canvas = canvasRef.current;
      const ctx = ctxRef.current;
      if (!canvas || !ctx || canvas.width === 0 || canvas.height === 0) return;

      const { totalFrames: maxCount, getDecodedFrame: getExact, getNearestDecodedFrame: getNearest } =
        frameApiRef.current;
      const maxIdx = Math.max(0, maxCount - 1);
      const clamped = Math.max(0, Math.min(maxIdx, frameValue));

      let idx0 = Math.floor(clamped);
      let idx1 = -1;
      let alphaStep = 0;
      let bmp0: ImageBitmap | null = null;
      let bmp1: ImageBitmap | null = null;

      if (allowCrossfade) {
        const nextIdx = Math.min(maxIdx, idx0 + 1);
        const rawAlpha = clamped - idx0;
        const quantized = Math.round(rawAlpha * CROSSFADE_STEPS);

        if (quantized > 0 && quantized < CROSSFADE_STEPS && nextIdx !== idx0) {
          const b0 = getExact(idx0);
          const b1 = getExact(nextIdx);
          if (b0 && b1) {
            bmp0 = b0;
            bmp1 = b1;
            idx1 = nextIdx;
            alphaStep = quantized;
          }
        }
      }

      if (!bmp0) {
        const nearest = getNearest(clamped);
        if (!nearest) return;
        idx0 = nearest.index;
        bmp0 = nearest.bitmap;
        idx1 = -1;
        alphaStep = 0;
      }

      const last = lastDrawStateRef.current;
      if (
        last.idx0 === idx0 &&
        last.idx1 === idx1 &&
        last.alphaStep === alphaStep &&
        last.w === canvas.width &&
        last.h === canvas.height
      ) {
        return;
      }

      ctx.globalAlpha = 1;
      drawBitmapCover(ctx, bmp0, canvas.width, canvas.height);

      if (bmp1 && alphaStep > 0) {
        ctx.globalAlpha = alphaStep / CROSSFADE_STEPS;
        drawBitmapCover(ctx, bmp1, canvas.width, canvas.height);
        ctx.globalAlpha = 1;
      }

      last.idx0 = idx0;
      last.idx1 = idx1;
      last.alphaStep = alphaStep;
      last.w = canvas.width;
      last.h = canvas.height;

      if (!canvasRevealedRef.current) {
        canvasRevealedRef.current = true;
        canvas.style.opacity = '1';
        if (pictureRef.current) {
          pictureRef.current.style.visibility = 'hidden';
        }
      }
    };

    const gsapCtx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * (isMobile ? 3.5 : 5))}`,
        pin: true,
        anticipatePin: 1,
        refreshPriority: 10,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          const prevTarget = targetProgressRef.current;
          if (p !== prevTarget) {
            scrollDirRef.current = p >= prevTarget ? 1 : -1;
            targetProgressRef.current = p;
            const maxIdx = Math.max(0, frameApiRef.current.totalFrames - 1);
            targetFrameRef.current = p * maxIdx;
            frameApiRef.current.setFocus(targetFrameRef.current, scrollDirRef.current);
            needsDrawRef.current = true;
          }
        },
      });
      scrollTriggerRef.current = st;
    }, sectionRef);

    // Seed initial focus window at frame 0
    frameApiRef.current.setFocus(0, 1);
    syncScrollOverlays(0);

    // Single animation loop callback driven by gsap.ticker (runs right after Lenis)
    const onTick = (_time: number, deltaTime: number) => {
      if (document.hidden) return;
      if (!heroVisibleRef.current && !needsDrawRef.current) return;

      const targetFrame = targetFrameRef.current;
      const currentFrame = displayFrameRef.current;
      const diff = targetFrame - currentFrame;
      const absDiff = Math.abs(diff);

      if (absDiff < 0.002 && !needsDrawRef.current) {
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, deltaTime / 1000));
      let nextFrame = targetFrame;

      if (absDiff >= 0.002) {
        const factor = 1 - Math.exp(-SMOOTH_LAMBDA * dt);
        nextFrame = currentFrame + diff * factor;
        if (Math.abs(targetFrame - nextFrame) < 0.002) {
          nextFrame = targetFrame;
        }
        displayFrameRef.current = nextFrame;

        const maxIdx = Math.max(1, frameApiRef.current.totalFrames - 1);
        const nextProgress = Math.max(0, Math.min(1, nextFrame / maxIdx));
        if (Math.abs(nextProgress - displayProgressRef.current) > 0.0004 || nextFrame === targetFrame) {
          displayProgressRef.current = nextProgress;
          syncScrollOverlays(nextProgress);
        }

        frameApiRef.current.setFocus(nextFrame, scrollDirRef.current);
      }

      const allowCrossfade = absDiff < CROSSFADE_DELTA_THRESHOLD;
      renderFrame(displayFrameRef.current, allowCrossfade);
      needsDrawRef.current = Math.abs(targetFrame - displayFrameRef.current) >= 0.002;
    };

    gsap.ticker.add(onTick);

    return () => {
      gsap.ticker.remove(onTick);
      scrollTriggerRef.current = null;
      gsapCtx.revert();
    };
  }, [disablePinnedMotion, isMobile, stages]);

  const handleStageTabClick = (idx: number) => {
    if (disablePinnedMotion) {
      setStaticStageIdx(idx);
      return;
    }
    if (scrollTriggerRef.current) {
      const st = scrollTriggerRef.current;
      const targetProgress =
        idx === 0
          ? 0
          : Math.min(0.98, stages[idx].progressStart + 0.04);
      const targetScroll = st.start + (st.end - st.start) * targetProgress;
      if (onScrollToY) {
        onScrollToY(targetScroll);
      } else {
        window.scrollTo({ top: targetScroll, behavior: 'smooth' });
      }
    }
  };

  const handleCurrentStageAction = () => {
    const idx = disablePinnedMotion ? staticStageIdx : activeStageIdxRef.current;
    const stage = stages[idx];
    if (stage?.quoteCategory && onSelectCategory) {
      onSelectCategory(stage.quoteCategory);
    }
  };

  const initialStage = stages[disablePinnedMotion ? staticStageIdx : 0];

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative h-[100svh] min-h-[640px] w-full bg-[#141312] text-[#F4F0E8] flex flex-col justify-between overflow-hidden"
    >
      {/* Background Frame Layer: Immediate LCP WebP poster + single HiDPI Scroll-Scrubbed Canvas */}
      <div className="absolute inset-0 z-0" style={{ contain: 'strict' }}>
        <picture ref={pictureRef}>
          <source
            media="(min-width: 768px)"
            srcSet={disablePinnedMotion ? initialStage.desktopImage : stages[0].desktopImage}
            type="image/webp"
          />
          <img
            src={disablePinnedMotion ? initialStage.mobileImage : stages[0].mobileImage}
            alt={initialStage.alt}
            fetchPriority="high"
            decoding="sync"
            width={1440}
            height={810}
            className="w-full h-full object-cover object-center"
          />
        </picture>

        {!disablePinnedMotion && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            style={{ opacity: 0, transform: 'translateZ(0)' }}
            className="absolute inset-0 w-full h-full block"
          />
        )}

        {/* Editorial contrast scrims — updated via ref without React renders */}
        <div
          ref={scrimRef}
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#141312]/90 via-[#141312]/58 to-[#141312]/28"
          style={{ opacity: 1, willChange: 'opacity' }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141312] via-transparent to-[#141312]/62"
        />
      </div>

      {/* Main content container — headline and both buttons immediately visible at scroll 0 */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28 pb-6 flex-1 flex flex-col justify-center">
        <div ref={introOverlayRef} className="max-w-4xl">
          <div className="inline-flex items-center gap-2.5 border border-[#D9B98A]/35 bg-[#141312]/78 px-3.5 py-1.5 rounded-[2px] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#2FA7A0] shrink-0" aria-hidden="true" />
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.14em] text-[#D9B98A]">
              {siteContent.hero.eyebrow}
            </span>
          </div>

          <h1 className="font-display-tight text-[clamp(2.3rem,5vw,4.55rem)] font-extrabold uppercase text-[#F4F0E8] max-w-[23ch]">
            {siteContent.hero.headline}
          </h1>

          <p className="mt-4 sm:mt-5 text-[0.95rem] sm:text-lg leading-relaxed text-[#F4F0E8]/86 max-w-2xl font-normal">
            {siteContent.hero.subheadline}
          </p>

          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href={siteContent.company.whatsappPrimaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-[4px] bg-[#2FA7A0] px-6 py-3.5 sm:py-4 text-sm sm:text-base font-bold text-[#141312] hover:bg-[#38b8b0] transition-colors shadow-lg shadow-black/30"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{siteContent.hero.primaryCta}</span>
            </a>

            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-[#D9B98A]/60 bg-[#141312]/72 px-6 py-3.5 sm:py-4 text-sm sm:text-base font-semibold text-[#F4F0E8] hover:border-[#D9B98A] hover:bg-[#1E1C1A] transition-colors"
            >
              <span>{siteContent.hero.secondaryCta}</span>
              <ArrowDownRight className="w-4 h-4 text-[#D9B98A]" aria-hidden="true" />
            </a>
          </div>

          {!disablePinnedMotion && (
            <div className="hidden sm:inline-flex items-center gap-2 mt-7 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D9B98A]/85">
              <ArrowDown className="w-3.5 h-3.5 text-[#2FA7A0]" aria-hidden="true" />
              <span>{siteContent.hero.scrollPrompt}</span>
            </div>
          )}
        </div>

        {/* Floating Stage Spotlight Label (appears smoothly during scroll stages 02..05) */}
        {!disablePinnedMotion && (
          <div
            ref={stageBadgeRef}
            style={{ opacity: 0, visibility: 'hidden', pointerEvents: 'none', willChange: 'opacity' }}
            className="absolute left-4 sm:left-6 lg:left-10 bottom-24 sm:bottom-24 z-20 max-w-md"
          >
            <div className="rounded-[4px] border border-[#D9B98A]/40 bg-[#141312]/92 p-4 sm:p-5 shadow-2xl shadow-black/50">
              <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2FA7A0]">
                <span ref={stageBadgeIndexRef}>Stage {initialStage.index} / 05</span>
                <span className="text-[#8C8A85]">·</span>
                <span ref={stageBadgeTagRef} className="text-[#D9B98A]">
                  {initialStage.shortTag}
                </span>
              </div>
              <p
                ref={stageBadgeLabelRef}
                className="mt-1.5 font-display-tight text-2xl sm:text-3xl font-extrabold uppercase text-[#F4F0E8]"
              >
                {initialStage.label}
              </p>
              <a
                ref={stageBadgeLinkRef}
                href={initialStage.targetHref}
                onClick={handleCurrentStageAction}
                className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[#D9B98A] hover:text-[#2FA7A0] transition-colors"
              >
                <span>Jump to section</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Bottom architectural 5-stage progress rail */}
      <div
        className="relative z-20 border-t border-[#2E2B27]/90 bg-[#141312]/94"
        style={{ contain: 'layout style' }}
      >
        {/* Live continuous scroll progress hairline (compositor-only scaleX, zero layout) */}
        {!disablePinnedMotion && (
          <div className="h-[2px] w-full bg-[#2E2B27] overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full bg-[#2FA7A0] origin-left"
              style={{ transform: 'scaleX(0.04)', willChange: 'transform' }}
            />
          </div>
        )}

        <div className="mx-auto max-w-[1380px] pl-4 pr-20 sm:pl-6 sm:pr-44 lg:pl-10 lg:pr-48 py-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
            role="tablist"
            aria-label="Material journey stages"
          >
            {stages.map((stage, idx) => {
              const isInitialActive = disablePinnedMotion ? idx === staticStageIdx : idx === 0;
              return (
                <button
                  key={stage.id}
                  ref={(el) => {
                    tabButtonRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isInitialActive}
                  data-active={isInitialActive ? 'true' : 'false'}
                  onClick={() => handleStageTabClick(idx)}
                  className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[3px] border text-[11px] font-mono uppercase tracking-[0.06em] transition-colors cursor-pointer border-[#2E2B27] bg-transparent text-[#8C8A85] hover:text-[#F4F0E8] hover:border-[#8C8A85]/60 data-[active=true]:border-[#D9B98A] data-[active=true]:bg-[#D9B98A]/15 data-[active=true]:text-[#F4F0E8]"
                >
                  <span
                    ref={(el) => {
                      tabNumberRefs.current[idx] = el;
                    }}
                    data-active={isInitialActive ? 'true' : 'false'}
                    className="text-[#8C8A85] data-[active=true]:text-[#2FA7A0]"
                  >
                    {stage.index}
                  </span>
                  <span>{stage.shortTag}</span>
                </button>
              );
            })}
          </div>

          <a
            ref={railStageLinkRef}
            href={initialStage.targetHref}
            onClick={handleCurrentStageAction}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#D9B98A] hover:text-[#F4F0E8] transition-colors shrink-0"
          >
            <span
              ref={railStageIndexRef}
              className="font-mono uppercase tracking-[0.1em] text-[#8C8A85]"
            >
              Stage {initialStage.index}:
            </span>
            <span ref={railStageLabelRef}>{initialStage.label}</span>
            <ArrowUpRight className="w-4 h-4 text-[#2FA7A0]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
