import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { siteContent } from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

interface TrackRecordProps {
  onOrderClick: () => void;
  reducedMotion?: boolean;
}

export const TrackRecord: React.FC<TrackRecordProps> = ({
  onOrderClick,
  reducedMotion = false,
}) => {
  const { featured, records } = siteContent.trackRecord;
  const sectionRef = useRef<HTMLElement | null>(null);
  const watermarkRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<SVGSVGElement | null>(null);
  const featuredImgRef = useRef<HTMLDivElement | null>(null);
  const siteImgRef = useRef<HTMLImageElement | null>(null);
  const awardValueRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Horizontal drifting watermark typography scrubbed to scroll
      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      // 2. Self-drawing CEB verification seal SVG
      const sealPaths = sealRef.current?.querySelectorAll<SVGGeometryElement>(
        '.seal-draw'
      );
      if (sealPaths && sealPaths.length > 0) {
        sealPaths.forEach((el) => {
          const len = el.getTotalLength();
          gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
        });
        gsap.to(sealPaths, {
          strokeDashoffset: 0,
          duration: 1.05,
          stagger: 0.14,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sealRef.current,
            start: 'top 88%',
            once: true,
          },
        });
      }

      // 3. Dramatic scrubbed clip-path curtain reveal on featured photo
      if (featuredImgRef.current) {
        gsap.fromTo(
          featuredImgRef.current,
          { clipPath: 'inset(0% 100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.95,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: featuredImgRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      // 4. Live rolling currency value for the CEB award
      if (awardValueRef.current) {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: 2404660,
          duration: 1.35,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: awardValueRef.current,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            if (awardValueRef.current) {
              awardValueRef.current.textContent = `LKR ${Math.round(obj.val).toLocaleString('en-LK')}.00`;
            }
          },
        });
      }

      // 5. Continuous vertical parallax on Sri Lankan construction site image
      if (siteImgRef.current) {
        gsap.fromTo(
          siteImgRef.current,
          { yPercent: -7, scale: 1.14 },
          {
            yPercent: 7,
            scale: 1.14,
            ease: 'none',
            scrollTrigger: {
              trigger: siteImgRef.current.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="track-record"
      ref={sectionRef}
      aria-labelledby="track-record-heading"
      className="relative bg-[#0B0F17] text-[#F4F6FA] blueprint-grid-dark py-20 sm:py-28 lg:py-32 border-t border-[#1F2937] overflow-hidden"
    >
      {/* Monumental drifting watermark text */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-12 inset-x-0 flex justify-center overflow-hidden opacity-[0.045]"
      >
        <span className="font-display-tight text-[clamp(8rem,22vw,20rem)] font-extrabold uppercase whitespace-nowrap text-white leading-none">
          LAKVIJAYA · NWSDB · CIDA C7
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <header className="max-w-3xl">
            <p className="section-eyebrow text-[#D4B483] mb-3">
              {siteContent.trackRecord.eyebrow}
            </p>
            <h2 id="track-record-heading" className="section-heading text-white">
              {siteContent.trackRecord.heading}
            </h2>
          </header>

          {/* Self-drawing SVG Verification Seal */}
          <div className="flex items-center gap-4 shrink-0">
            <svg
              ref={sealRef}
              viewBox="0 0 88 88"
              fill="none"
              aria-hidden="true"
              className="w-16 h-16 sm:w-20 sm:h-20"
            >
              <circle
                cx="44"
                cy="44"
                r="39"
                stroke="#D4B483"
                strokeWidth="1.75"
                strokeDasharray="6 4"
                className="seal-draw"
              />
              <circle
                cx="44"
                cy="44"
                r="29"
                stroke="#60A5FA"
                strokeWidth="2.2"
                className="seal-draw"
              />
              <path
                d="M31 44.5L40 53.5L57.5 34.5"
                stroke="#FFFFFF"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="seal-draw"
              />
            </svg>
            <div className="text-xs leading-snug">
              <p className="font-bold uppercase tracking-wider text-white">Publicly Verified</p>
              <p className="text-[#9CA3AF]">ceb.lk · cida.gov.lk · waterboard.lk</p>
            </div>
          </div>
        </div>

        {/* Featured Award Stage (Full Architectural Split + Curtain Reveal) */}
        <article className="border-y border-[#1F2937] grid grid-cols-1 lg:grid-cols-12">
          <div className="relative lg:col-span-6 min-h-[320px] sm:min-h-[420px] overflow-hidden bg-[#111827]">
            <div ref={featuredImgRef} className="absolute inset-0">
              <picture>
                <source
                  media="(min-width: 768px)"
                  srcSet={featured.imageDesktop}
                  type="image/webp"
                />
                <img
                  src={featured.imageMobile}
                  alt={featured.imageAlt}
                  loading="lazy"
                  decoding="async"
                  width={1440}
                  height={810}
                  className="w-full h-full object-cover"
                />
              </picture>
              <div aria-hidden="true" className="card-overlay-scrim absolute inset-0" />
            </div>

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 z-10">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D4B483]">
                {featured.badge}
              </p>
              <p className="mt-1.5 font-display-tight text-3xl sm:text-4xl font-extrabold uppercase text-white">
                {featured.organization}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 py-8 sm:py-10 lg:pl-12 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#60A5FA]">
                Featured Contract Award
              </p>
              <h3 className="mt-2 font-display-tight text-3xl sm:text-5xl font-extrabold uppercase text-white">
                {featured.project}
              </h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#D1D5DB]">
                {featured.description}
              </p>

              {/* Live Animated Tender Value Callout */}
              <div className="mt-7 pt-6 border-t border-[#1F2937] grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-medium text-[#9CA3AF]">Awarded Contract Value</p>
                  <p className="mt-1 font-display-tight text-3xl sm:text-4xl font-extrabold text-[#D4B483] tabular-nums">
                    <span ref={awardValueRef}>LKR 2,404,660.00</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#9CA3AF]">Tender Reference</p>
                  <p className="mt-1 font-display-tight text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                    LV/Q/2025/0627
                  </p>
                </div>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={onOrderClick}
                className="group btn-tactile inline-flex items-center gap-2 rounded-[4px] bg-[#1D4ED8] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#1E40AF] cursor-pointer"
              >
                <span>Request Institutional / Bulk Quote</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </article>

        {/* Secondary Institutional Records + Parallax Sri Lankan Construction Site */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 divide-y divide-[#1F2937]">
            {records.map((rec) => (
              <div key={rec.id} className="py-6 flex items-start gap-4">
                <CheckCircle2
                  className="w-5 h-5 text-[#60A5FA] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#D4B483]">
                      {rec.tag}
                    </p>
                    <span className="text-xs text-[#9CA3AF]">{rec.sourceLabel}</span>
                  </div>
                  <h3 className="mt-1 text-lg sm:text-xl font-bold text-white">{rec.title}</h3>
                  <p className="text-sm font-semibold text-[#60A5FA] mt-0.5">{rec.meta}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#D1D5DB]">{rec.summary}</p>
                </div>
              </div>
            ))}
          </div>

          <figure className="relative lg:col-span-5 min-h-[300px] overflow-hidden border border-[#1F2937] bg-[#111827]">
            <picture>
              <source
                media="(min-width: 768px)"
                srcSet={siteContent.trackRecord.siteImageDesktop}
                type="image/webp"
              />
              <img
                ref={siteImgRef}
                src={siteContent.trackRecord.siteImageMobile}
                alt={siteContent.trackRecord.siteImageAlt}
                loading="lazy"
                decoding="async"
                width={1440}
                height={810}
                className="w-full h-full object-cover"
              />
            </picture>
            <div aria-hidden="true" className="card-overlay-scrim absolute inset-0" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 z-10">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D4B483]">
                In-House Supply + Contracting
              </p>
              <p className="mt-1 text-base font-semibold text-white leading-snug">
                Direct aggregate, sand, and CIDA C7 civil support for Sri Lankan project sites.
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
