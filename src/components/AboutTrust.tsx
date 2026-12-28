import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Droplets, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { siteContent, type TrustBadge } from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

interface AboutTrustProps {
  reducedMotion?: boolean;
}

const HEADING_LINES = [
  'Decades of',
  'Reliability in Supply',
  '& Construction',
];

const BODY_SEGMENTS = [
  'Based in Modarawaththa, Nawagamuwa, Ariyarathna Suppliers & Construction (Pvt) Ltd has spent more than three decades supplying high-grade building materials and specialized filtration media to contractors, water-treatment facilities, and homeowners.',
  'As an approved supplier registered with both the Construction Industry Development Authority (CIDA) and the National Water Supply & Drainage Board, we provide consistent material grading, custom sizing, and dependable islandwide delivery.',
];

function BadgeIcon({ type }: { type: TrustBadge['icon'] }) {
  const iconClass = 'w-5 h-5 text-[#1C7570]';
  switch (type) {
    case 'experience':
      return <Award className={iconClass} aria-hidden="true" />;
    case 'water':
      return <Droplets className={iconClass} aria-hidden="true" />;
    case 'compliance':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'grading':
      return <SlidersHorizontal className={iconClass} aria-hidden="true" />;
  }
}

export const AboutTrust: React.FC<AboutTrustProps> = ({ reducedMotion = false }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Line-by-line heading & body reveal
      const lines = gsap.utils.toArray<HTMLElement>('[data-reveal-line]');
      gsap.fromTo(
        lines,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      // Four badge cards lock into place like stacked blocks
      const blocks = gsap.utils.toArray<HTMLElement>('[data-trust-block]');
      gsap.fromTo(
        blocks,
        { y: -32, opacity: 0, scale: 0.985 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.62,
          stagger: 0.12,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '[data-trust-stack]',
            start: 'top 78%',
            once: true,
          },
        }
      );

      // "30+" counts up once
      if (counterRef.current) {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: 30,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: counterRef.current,
            start: 'top 86%',
            once: true,
          },
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = `${Math.round(obj.val)}+`;
            }
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative bg-[#F4F0E8] text-[#141312] mineral-grain arch-grid-light py-20 sm:py-28 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8F6B36] font-medium mb-4">
              {siteContent.about.eyebrow}
            </p>

            <h2
              id="about-heading"
              aria-label={siteContent.about.heading}
              className="font-display-tight text-[clamp(2.4rem,5vw,4.5rem)] font-extrabold uppercase text-[#141312]"
            >
              {HEADING_LINES.map((line) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <span data-reveal-line className="block will-change-transform">
                    {line}
                  </span>
                </span>
              ))}
            </h2>

            <div className="mt-8 border-l-2 border-[#1C7570] pl-5 sm:pl-7 space-y-4">
              {BODY_SEGMENTS.map((segment, i) => (
                <div key={i} className="overflow-hidden">
                  <p
                    data-reveal-line
                    className="text-base sm:text-lg leading-[1.75] text-[#2B2926] max-w-[60ch] will-change-transform"
                  >
                    {segment}
                  </p>
                </div>
              ))}
            </div>

            {/* Quiet monumental stat anchor ("30+" counts up once) */}
            <div className="mt-10 pt-8 border-t border-[#141312]/12 flex flex-wrap items-baseline gap-x-10 gap-y-4">
              <div>
                <span
                  ref={counterRef}
                  className="font-display-tight text-6xl sm:text-7xl font-extrabold text-[#141312] tabular-nums"
                >
                  30+
                </span>
                <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#52504C] mt-1">
                  Years Serving Sri Lanka
                </span>
              </div>
              <div className="max-w-xs">
                <p className="text-sm text-[#52504C] leading-relaxed">
                  Operating from Modarawaththa, Nawagamuwa with dependable islandwide material dispatch.
                </p>
              </div>
            </div>
          </div>

          {/* Right stacked masonry-block trust cards */}
          <div data-trust-stack className="lg:col-span-5 flex flex-col gap-3.5">
            {siteContent.about.trustBadges.map((badge, index) => (
              <article
                key={badge.id}
                data-trust-block
                className="group relative rounded-[4px] border border-[#141312]/14 bg-[#EAE3D5]/85 p-5 sm:p-6 transition-colors hover:border-[#1C7570]/60 hover:bg-[#EAE3D5] will-change-transform"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-[3px] bg-[#F4F0E8] border border-[#141312]/12 shrink-0">
                      <BadgeIcon type={badge.icon} />
                    </span>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8F6B36]">
                        0{index + 1}
                      </span>
                      <h3 className="font-display-tight text-2xl sm:text-[1.65rem] font-bold uppercase text-[#141312]">
                        {badge.title}
                      </h3>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-sm sm:text-[0.95rem] leading-relaxed text-[#464440] pl-[54px]">
                  {badge.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
