import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

interface WhyChooseUsProps {
  reducedMotion?: boolean;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ reducedMotion = false }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contourGroupRef = useRef<SVGGElement | null>(null);
  const yearRef = useRef<HTMLSpanElement | null>(null);
  const tenderRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Self-drawing geological/sieve strata contour lines scrubbed on scroll
      const paths = contourGroupRef.current?.querySelectorAll<SVGPathElement>('path');
      if (paths && paths.length > 0) {
        paths.forEach((path, i) => {
          const length = path.getTotalLength();
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
          gsap.to(path, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              end: 'bottom 55%',
              scrub: 0.4 + i * 0.1,
            },
          });
        });
      }

      // 2. Smooth metric roll-up counters on enter (keeps exact final values)
      if (yearRef.current) {
        const obj = { val: 1964 };
        gsap.to(obj, {
          val: 1994,
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: yearRef.current,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            if (yearRef.current) {
              yearRef.current.textContent = String(Math.round(obj.val));
            }
          },
        });
      }

      if (tenderRef.current) {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: 2.4,
          duration: 1.25,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: tenderRef.current,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            if (tenderRef.current) {
              tenderRef.current.textContent = `${obj.val.toFixed(1)}M+`;
            }
          },
        });
      }

      // 3. Staggered reveal on architectural ledger rows
      gsap.from('.why-ledger-item', {
        y: 26,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.why-ledger-list',
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      aria-labelledby="why-us-heading"
      className="relative bg-[#F6F7F9] text-[#0F172A] blueprint-grid-light py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      {/* Self-drawing geological strata SVG graphic (background architectural linework) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute right-0 top-12 w-full h-[420px] opacity-35"
      >
        <g ref={contourGroupRef} stroke="#1D4ED8" strokeWidth="1.25">
          <path d="M-20 340 C 260 280, 480 390, 760 240 C 1020 100, 1220 220, 1460 110" />
          <path d="M-20 375 C 310 310, 520 420, 810 275 C 1080 140, 1260 250, 1460 155" strokeOpacity="0.65" />
          <path d="M-20 405 C 340 345, 580 435, 860 310 C 1110 190, 1290 290, 1460 210" stroke="#7A5621" strokeOpacity="0.55" />
        </g>
      </svg>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
          <header className="lg:col-span-7">
            <p className="section-eyebrow text-[#1D4ED8] mb-3">
              {siteContent.whyUs.eyebrow}
            </p>
            <h2 id="why-us-heading" className="section-heading text-[#0F172A]">
              {siteContent.whyUs.heading}
            </h2>
          </header>

          <p className="lg:col-span-5 section-lead text-[#334155] max-w-[54ch]">
            {siteContent.whyUs.subtitle}
          </p>
        </div>

        {/* Monumental Typographic Proof Row (live animated counters) */}
        <dl
          aria-label="Key verified metrics"
          className="mt-14 sm:mt-16 py-10 sm:py-12 border-y border-[#0F172A]/15 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10"
        >
          {siteContent.whyUs.stats.map((stat) => (
            <div key={stat.id} className="group">
              <dt className="font-display-tight text-6xl sm:text-7xl font-extrabold text-[#1D4ED8] tabular-nums leading-none">
                {stat.id === 'years' ? (
                  <span ref={yearRef}>{stat.value}</span>
                ) : stat.id === 'ceb' ? (
                  <span ref={tenderRef}>{stat.value}</span>
                ) : (
                  stat.value
                )}
              </dt>
              <div
                aria-hidden="true"
                className="mt-3 h-[2px] w-12 bg-[#0F172A]/20 transition-all duration-300 group-hover:w-20 group-hover:bg-[#1D4ED8]"
              />
              <dd className="mt-3 space-y-1">
                <p className="text-sm sm:text-base font-bold text-[#0F172A]">{stat.label}</p>
                <p className="text-xs sm:text-sm leading-relaxed text-[#475569]">
                  {stat.detail}
                </p>
              </dd>
            </div>
          ))}
        </dl>

        {/* Full-Width Kinetic Architectural Ledger (ZERO generic icon boxes) */}
        <div className="why-ledger-list mt-14 sm:mt-16">
          <div className="flex items-center justify-between pb-4 border-b border-[#0F172A]/15">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7A5621]">
              Six Reasons Buyers Trust Us
            </p>
            <p className="text-xs font-medium text-[#475569] hidden sm:block">
              Hover any capability row
            </p>
          </div>

          <ul className="divide-y divide-[#0F172A]/15 border-b border-[#0F172A]/15">
            {siteContent.whyUs.reasons.map((reason, idx) => (
              <li key={reason.id} className="why-ledger-item">
                <a
                  href="#order"
                  className="ledger-row group py-6 sm:py-7 px-3 sm:px-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-center transition-colors duration-300 hover:text-white focus-visible:text-white"
                >
                  <span className="md:col-span-1 font-display-tight text-2xl sm:text-3xl font-extrabold text-[#1D4ED8] group-hover:text-[#D4B483] group-focus-visible:text-[#D4B483] transition-colors tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="md:col-span-4 font-display-tight text-2xl sm:text-3xl font-extrabold uppercase text-[#0F172A] group-hover:text-white group-focus-visible:text-white transition-colors">
                    {reason.title}
                  </h3>
                  <p className="md:col-span-6 text-sm sm:text-[0.95rem] leading-relaxed text-[#475569] group-hover:text-white/90 group-focus-visible:text-white/90 transition-colors">
                    {reason.description}
                  </p>
                  <span className="hidden md:flex md:col-span-1 justify-end">
                    <ArrowUpRight
                      className="w-5 h-5 text-[#1D4ED8] group-hover:text-white group-focus-visible:text-white transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
