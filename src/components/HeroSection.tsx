import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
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
    sh = imgW / canvasRatio;
    sy = (imgH - sh) * 0.5;
  } else {
    sw = imgH * canvasRatio;
    sx = (imgW - sw) * 0.5;
  }

  return { imgW, imgH, canvasW, canvasH, sx, sy, sw, sh };
}

const SMOOTH_LAMBDA = 14;
const CROSSFADE_DELTA_THRESHOLD = 1.25;
const CROSSFADE_STEPS = 40;
const RING_CIRCUMFERENCE = 2 * Math.PI * 28;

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
  const [staticStageIdx, setStaticStageIdx] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const pictureRef = useRef<HTMLPictureElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);
  const introOverlayRef = useRef<HTMLDivElement | null>(null);
  const chapterOverlayRef = useRef<HTMLDivElement | null>(null);
  const chapterNumRef = useRef<HTMLSpanElement | null>(null);
  const chapterEyebrowRef = useRef<HTMLParagraphElement | null>(null);
  const chapterTitleRef = useRef<HTMLParagraphElement | null>(null);
  const chapterBodyRef = useRef<HTMLParagraphElement | null>(null);
  const chapterLinkRef = useRef<HTMLAnchorElement | null>(null);
  const chapterLinkLabelRef = useRef<HTMLSpanElement | null>(null);
  const chapterRuleRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const ringCircleRef = useRef<SVGCircleElement | null>(null);
  const ringLabelRef = useRef<HTMLSpanElement | null>(null);
  const pctLabelRef = useRef<HTMLSpanElement | null>(null);
  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);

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
    chapterOpacity: -1,
    chapterY: -999,
    chapterVisible: false,
    ringOffset: -1,
    pct: -1,
  });
  const coverCropRef = useRef<CoverCrop | null>(null);
  const lastDrawStateRef = useRef({
    idx0: -1,
    idx1: -1,
    alphaStep: -1,
    w: 0,
    h: 0,
  });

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

  // Zero-render DOM sync for stage tabs & kinetic chapter overlay
  const syncStageDom = (nextStage: number) => {
    const prevStage = activeStageIdxRef.current;
    if (prevStage === nextStage) return;
    activeStageIdxRef.current = nextStage;

    const stage = stages[nextStage];
    const numStr = `0${nextStage + 1}`;
    if (chapterNumRef.current) chapterNumRef.current.textContent = numStr;
    if (ringLabelRef.current) ringLabelRef.current.textContent = numStr;
    if (chapterEyebrowRef.current) chapterEyebrowRef.current.textContent = stage.eyebrow;
    if (chapterTitleRef.current) chapterTitleRef.current.textContent = stage.title;
    if (chapterBodyRef.current) chapterBodyRef.current.textContent = stage.body;
    if (chapterLinkRef.current) chapterLinkRef.current.setAttribute('href', stage.targetHref);
    if (chapterLinkLabelRef.current) chapterLinkLabelRef.current.textContent = stage.ctaLabel;

    // Trigger crisp wipe on cobalt rule & subtle text glide on chapter switch
    if (chapterRuleRef.current && !disablePinnedMotion) {
      chapterRuleRef.current.animate(
        [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
        { duration: 480, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' }
      );
    }
    if (chapterTitleRef.current && !disablePinnedMotion) {
      chapterTitleRef.current.animate(
        [
          { opacity: 0.2, transform: 'translate3d(0, 14px, 0)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        ],
        { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
      );
    }

    const prevBtn = tabButtonRefs.current[prevStage];
    if (prevBtn) {
      prevBtn.setAttribute('aria-selected', 'false');
      prevBtn.dataset.active = 'false';
    }
    const nextBtn = tabButtonRefs.current[nextStage];
    if (nextBtn) {
      nextBtn.setAttribute('aria-selected', 'true');
      nextBtn.dataset.active = 'true';
    }
  };

  const syncScrollOverlays = (p: number) => {
    const cache = lastOverlayStateRef.current;

    if (scrimRef.current) {
      const scrimOpacity = Math.max(0.55, 1 - p * 0.45);
      if (Math.abs(scrimOpacity - cache.scrimOpacity) >= 0.004) {
        cache.scrimOpacity = scrimOpacity;
        scrimRef.current.style.opacity = scrimOpacity.toFixed(3);
      }
    }

    if (progressBarRef.current) {
      const scale = Math.max(0.02, Math.min(1, p));
      if (Math.abs(scale - cache.progressScale) >= 0.0015) {
        cache.progressScale = scale;
        progressBarRef.current.style.transform = `scaleX(${scale.toFixed(4)})`;
      }
    }

    if (ringCircleRef.current) {
      const offset = RING_CIRCUMFERENCE * (1 - Math.max(0.04, Math.min(1, p)));
      if (Math.abs(offset - cache.ringOffset) >= 0.25) {
        cache.ringOffset = offset;
        ringCircleRef.current.style.strokeDashoffset = offset.toFixed(2);
      }
    }

    if (pctLabelRef.current) {
      const pct = Math.round(p * 100);
      if (pct !== cache.pct) {
        cache.pct = pct;
        pctLabelRef.current.textContent = `${String(pct).padStart(2, '0')}%`;
      }
    }

    if (introOverlayRef.current) {
      const introOpacity = p <= 0.09 ? 1 : Math.max(0, 1 - (p - 0.09) / 0.11);
      const introVisible = introOpacity > 0.005;
      if (introVisible !== cache.introVisible) {
        cache.introVisible = introVisible;
        introOverlayRef.current.style.visibility = introVisible ? 'visible' : 'hidden';
        introOverlayRef.current.style.pointerEvents = introVisible ? 'auto' : 'none';
      }
      if (introVisible || cache.introOpacity !== 0) {
        const clamped = introVisible ? introOpacity : 0;
        if (Math.abs(clamped - cache.introOpacity) >= 0.005) {
          cache.introOpacity = clamped;
          introOverlayRef.current.style.opacity = clamped.toFixed(3);
        }
        const y = -Math.min(34, p * 140);
        if (Math.abs(y - cache.introY) >= 0.25) {
          cache.introY = y;
          introOverlayRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
        }
      }
    }

    if (chapterOverlayRef.current) {
      const chapterOpacity = p < 0.17 ? 0 : Math.min(1, (p - 0.17) / 0.09);
      const chapterVisible = chapterOpacity > 0.005;
      if (chapterVisible !== cache.chapterVisible) {
        cache.chapterVisible = chapterVisible;
        chapterOverlayRef.current.style.visibility = chapterVisible ? 'visible' : 'hidden';
        chapterOverlayRef.current.style.pointerEvents = chapterVisible ? 'auto' : 'none';
      }
      const clamped = chapterVisible ? chapterOpacity : 0;
      if (Math.abs(clamped - cache.chapterOpacity) >= 0.005) {
        cache.chapterOpacity = clamped;
        chapterOverlayRef.current.style.opacity = clamped.toFixed(3);
      }
      const y = (1 - clamped) * 20;
      if (Math.abs(y - cache.chapterY) >= 0.25) {
        cache.chapterY = y;
        chapterOverlayRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      }
    }

    let nextStage = 0;
    for (let i = 0; i < stages.length; i++) {
      if (p >= stages[i].progressStart) nextStage = i;
    }
    syncStageDom(nextStage);
  };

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

  useEffect(() => {
    if (disablePinnedMotion) return;
    return subscribeFrameReady((decodedIdx) => {
      const dist = Math.abs(decodedIdx - displayFrameRef.current);
      if (dist <= 8 || !canvasRevealedRef.current) needsDrawRef.current = true;
    });
  }, [disablePinnedMotion, subscribeFrameReady]);

  useEffect(() => {
    if (disablePinnedMotion) return;
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        heroVisibleRef.current = visible;
        if (visible) needsDrawRef.current = true;
      },
      { rootMargin: '200px 0px' }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [disablePinnedMotion]);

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

      const {
        totalFrames: maxCount,
        getDecodedFrame: getExact,
        getNearestDecodedFrame: getNearest,
      } = frameApiRef.current;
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
        if (pictureRef.current) pictureRef.current.style.visibility = 'hidden';
      }
    };

    const gsapCtx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * (isMobile ? 2.2 : 3.0))}`,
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

    frameApiRef.current.setFocus(0, 1);
    syncScrollOverlays(0);

    const onTick = (_time: number, deltaTime: number) => {
      if (document.hidden) return;
      if (!heroVisibleRef.current && !needsDrawRef.current) return;

      const targetFrame = targetFrameRef.current;
      const currentFrame = displayFrameRef.current;
      const diff = targetFrame - currentFrame;
      const absDiff = Math.abs(diff);

      if (absDiff < 0.002 && !needsDrawRef.current) return;

      const dt = Math.min(0.05, Math.max(0.001, deltaTime / 1000));
      let nextFrame = targetFrame;

      if (absDiff >= 0.002) {
        const factor = 1 - Math.exp(-SMOOTH_LAMBDA * dt);
        nextFrame = currentFrame + diff * factor;
        if (Math.abs(targetFrame - nextFrame) < 0.002) nextFrame = targetFrame;
        displayFrameRef.current = nextFrame;

        const maxIdx = Math.max(1, frameApiRef.current.totalFrames - 1);
        const nextProgress = Math.max(0, Math.min(1, nextFrame / maxIdx));
        if (
          Math.abs(nextProgress - displayProgressRef.current) > 0.0004 ||
          nextFrame === targetFrame
        ) {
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
      const targetProgress = idx === 0 ? 0 : Math.min(0.98, stages[idx].progressStart + 0.04);
      const targetScroll = st.start + (st.end - st.start) * targetProgress;
      if (onScrollToY) onScrollToY(targetScroll);
      else window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  };

  const handleChapterAction = () => {
    const idx = disablePinnedMotion ? staticStageIdx : activeStageIdxRef.current;
    const stage = stages[idx];
    if (stage?.quoteCategory && onSelectCategory) onSelectCategory(stage.quoteCategory);
  };

  const initialStage = stages[disablePinnedMotion ? staticStageIdx : 0];

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative h-[100svh] min-h-[620px] w-full bg-[#0B0F17] text-[#F4F6FA] flex flex-col justify-between overflow-hidden"
    >
      {/* Background Scroll-Scrubbed Film Canvas */}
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

        <div
          ref={scrimRef}
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0F17]/95 via-[#0B0F17]/66 to-[#0B0F17]/20"
          style={{ opacity: 1, willChange: 'opacity' }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-transparent to-[#0B0F17]/58"
        />

        {/* Subtle Architectural Drafting Corner Ticks */}
        <div aria-hidden="true" className="hidden lg:block pointer-events-none absolute inset-x-10 top-24 bottom-20 border border-white/[0.06]">
          <span className="absolute -top-px -left-px w-6 h-px bg-[#60A5FA]/70" />
          <span className="absolute -top-px -left-px w-px h-6 bg-[#60A5FA]/70" />
          <span className="absolute -top-px -right-px w-6 h-px bg-[#D4B483]/70" />
          <span className="absolute -top-px -right-px w-px h-6 bg-[#D4B483]/70" />
          <span className="absolute -bottom-px -left-px w-6 h-px bg-[#D4B483]/70" />
          <span className="absolute -bottom-px -left-px w-px h-6 bg-[#D4B483]/70" />
          <span className="absolute -bottom-px -right-px w-6 h-px bg-[#60A5FA]/70" />
          <span className="absolute -bottom-px -right-px w-px h-6 bg-[#60A5FA]/70" />
        </div>
      </div>

      {/* Main Content & Kinetic Text Overlays */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28 pb-8 flex-1 flex flex-col justify-center">
        {/* Opening Statement with Masked Baseline Title Reveals */}
        <div ref={introOverlayRef} className="max-w-4xl">
          <p
            className="hero-fade-play text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#D4B483] mb-4"
            style={{ animationDelay: '40ms' }}
          >
            {siteContent.hero.eyebrow}
          </p>

          <h1 className="font-display-tight text-[clamp(2.55rem,5.2vw,4.9rem)] font-extrabold uppercase text-white">
            <span className="line-mask mask-rise-play">
              <span style={{ animationDelay: '90ms' }}>Water Filter Media,</span>
            </span>
            <span className="line-mask mask-rise-play">
              <span style={{ animationDelay: '170ms' }}>Building Materials &amp;</span>
            </span>
            <span className="line-mask mask-rise-play">
              <span style={{ animationDelay: '250ms' }}>
                Civil Construction{' '}
                <span className="text-[#60A5FA] whitespace-nowrap">Since 1994</span>
              </span>
            </span>
          </h1>

          <p
            className="hero-fade-play mt-5 text-base sm:text-lg leading-relaxed text-[#E5E7EB] max-w-2xl"
            style={{ animationDelay: '340ms' }}
          >
            {siteContent.hero.subheadline}
          </p>

          <div
            className="hero-fade-play mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
            style={{ animationDelay: '420ms' }}
          >
            <a
              href={siteContent.company.whatsappPrimaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center justify-center gap-2.5 rounded-[4px] bg-[#1D4ED8] px-6 py-3.5 text-sm sm:text-base font-bold text-white hover:bg-[#1E40AF]"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{siteContent.hero.primaryCta}</span>
            </a>

            <a
              href={siteContent.contact.phones[0].telHref}
              className="btn-tactile inline-flex items-center justify-center gap-2 rounded-[4px] border border-white/30 bg-[#0B0F17]/70 px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:border-[#D4B483] hover:bg-[#111827] tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#D4B483]" aria-hidden="true" />
              <span>{siteContent.hero.secondaryCta}</span>
            </a>
          </div>
        </div>

        {/* Dynamic Scroll-Linked Chapter Text Overlay (stages 2..5) */}
        {!disablePinnedMotion && (
          <div
            ref={chapterOverlayRef}
            style={{
              opacity: 0,
              visibility: 'hidden',
              pointerEvents: 'none',
              willChange: 'transform, opacity',
            }}
            className="absolute inset-x-4 sm:inset-x-6 lg:inset-x-10 bottom-12 sm:bottom-16 max-w-2xl"
          >
            {/* Large faint kinetic chapter numeral */}
            <span
              ref={chapterNumRef}
              aria-hidden="true"
              className="block font-display-tight text-7xl sm:text-8xl lg:text-[7rem] font-extrabold text-white/15 leading-none -mb-5 select-none tabular-nums"
            >
              02
            </span>
            <div
              ref={chapterRuleRef}
              aria-hidden="true"
              className="h-[3px] w-24 bg-[#1D4ED8] origin-left mb-3"
            />
            <p
              ref={chapterEyebrowRef}
              className="text-xs font-bold uppercase tracking-[0.14em] text-[#D4B483]"
            >
              {stages[1].eyebrow}
            </p>
            <p
              ref={chapterTitleRef}
              className="mt-2 font-display-tight text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase text-white"
            >
              {stages[1].title}
            </p>
            <p
              ref={chapterBodyRef}
              className="mt-3 text-sm sm:text-base lg:text-lg leading-relaxed text-[#E5E7EB] max-w-xl"
            >
              {stages[1].body}
            </p>
            <a
              ref={chapterLinkRef}
              href={stages[1].targetHref}
              onClick={handleChapterAction}
              className="group mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#60A5FA] hover:text-white transition-colors"
            >
              <span ref={chapterLinkLabelRef}>{stages[1].ctaLabel}</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        )}

        {/* Live Circular SVG Scroll Progress Ring Gauge (bottom-right desktop) */}
        {!disablePinnedMotion && (
          <div
            aria-hidden="true"
            className="hidden md:flex flex-col items-center gap-2 absolute right-10 bottom-12 z-20"
          >
            <div className="relative w-16 h-16 flex items-center justify-center">
              <svg viewBox="0 0 64 64" className="w-16 h-16 -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="rgba(11,15,23,0.55)"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="2"
                />
                <circle
                  ref={ringCircleRef}
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="#60A5FA"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={RING_CIRCUMFERENCE * 0.96}
                />
              </svg>
              <span
                ref={ringLabelRef}
                className="absolute font-display-tight text-lg font-extrabold text-white tabular-nums"
              >
                01
              </span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span
                ref={pctLabelRef}
                className="text-[11px] font-bold tracking-wider text-[#D4B483] tabular-nums"
              >
                00%
              </span>
              <div className="w-px h-7 bg-white/20 overflow-hidden">
                <div className="scroll-cue-line w-full h-3 bg-[#60A5FA]" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom 5-Chapter Navigation Rail */}
      <div
        className="relative z-20 border-t border-[#1F2937] bg-[#0B0F17]/94"
        style={{ contain: 'layout style' }}
      >
        {!disablePinnedMotion && (
          <div className="h-[2px] w-full bg-[#1F2937] overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full bg-gradient-to-r from-[#1D4ED8] to-[#D4B483] origin-left"
              style={{ transform: 'scaleX(0.02)', willChange: 'transform' }}
            />
          </div>
        )}

        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 py-3 flex items-center justify-between gap-4">
          <div
            className="flex items-center gap-3.5 sm:gap-7 overflow-x-auto pb-0.5 sm:pb-0"
            role="tablist"
            aria-label="Company capabilities"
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
                  className="shrink-0 py-1.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer border-transparent text-[#9CA3AF] hover:text-white data-[active=true]:border-[#60A5FA] data-[active=true]:text-white"
                >
                  {stage.shortTag}
                </button>
              );
            })}
          </div>

          <a
            href="#order"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-[#D4B483] hover:text-white transition-colors shrink-0"
          >
            <span>Request quote</span>
            <ArrowUpRight className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
