import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { siteContent, type QuoteCategory } from '../data/siteContent';

interface OfferingsSectionProps {
  onOrderCategory: (category: QuoteCategory) => void;
}

export const OfferingsSection: React.FC<OfferingsSectionProps> = ({
  onOrderCategory,
}) => {
  const items = siteContent.offerings.items;
  const [activeIdx, setActiveIdx] = useState(0);
  const activeItem = items[activeIdx];

  return (
    <section
      id="offerings"
      aria-labelledby="offerings-heading"
      className="bg-[#F6F7F9] text-[#0F172A] py-20 sm:py-28 lg:py-32 border-t border-[#D5DCE6]"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <header className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-[#0F172A]/15">
          <div className="max-w-2xl">
            <p className="section-eyebrow text-[#1D4ED8] mb-3">
              {siteContent.offerings.eyebrow}
            </p>
            <h2 id="offerings-heading" className="section-heading text-[#0F172A]">
              {siteContent.offerings.heading}
            </h2>
          </div>

          <p className="section-lead text-[#475569] max-w-[46ch]">
            Select any core product line to preview details and jump straight to ordering.
          </p>
        </header>

        {/* Desktop Interactive Full-Bleed Split Stage (ZERO generic white cards) */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-12 pt-10 items-stretch">
          {/* Left: Oversized Interactive Typographic Index */}
          <div
            role="tablist"
            aria-label="Core material and service lines"
            className="lg:col-span-6 divide-y divide-[#0F172A]/15 border-b border-[#0F172A]/15 flex flex-col justify-between"
          >
            {items.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  id={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className="group w-full text-left py-7 transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-display-tight text-2xl font-extrabold tabular-nums transition-colors ${
                          active ? 'text-[#1D4ED8]' : 'text-[#94A3B8]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <span
                          className={`block font-display-tight text-4xl font-extrabold uppercase transition-transform duration-300 ${
                            active
                              ? 'text-[#0F172A] translate-x-2'
                              : 'text-[#64748B] group-hover:text-[#0F172A] group-hover:translate-x-1'
                          }`}
                        >
                          {item.shortLabel}
                        </span>
                        <span
                          className={`block text-xs font-bold uppercase tracking-[0.12em] mt-1.5 transition-colors ${
                            active ? 'text-[#7A5621]' : 'text-[#94A3B8]'
                          }`}
                        >
                          {item.overlayTag}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      className={`w-6 h-6 shrink-0 mt-1 transition-all duration-300 ${
                        active
                          ? 'text-[#1D4ED8] translate-x-0 opacity-100'
                          : 'text-[#94A3B8] -translate-x-1 opacity-50'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Animated active progress rule */}
                  <div
                    aria-hidden="true"
                    className={`mt-5 h-[2px] w-full origin-left transition-transform duration-300 ${
                      active ? 'bg-[#1D4ED8] scale-x-100' : 'bg-[#0F172A]/10 scale-x-0'
                    }`}
                  />

                  {active && (
                    <div className="panel-swap mt-4 pl-10 pr-4 space-y-3">
                      <p className="text-sm leading-relaxed text-[#334155]">
                        {item.description}
                      </p>
                      <ul className="grid grid-cols-1 xl:grid-cols-2 gap-x-4 gap-y-1.5 text-xs font-medium text-[#0F172A]">
                        {item.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1D4ED8] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Full-Height Masked Wipe Photo Stage */}
          <div className="lg:col-span-6 relative min-h-[540px]">
            <div className="sticky top-24 h-[540px] rounded-[4px] overflow-hidden bg-[#0B0F17]">
              <div key={activeItem.id} className="stage-wipe absolute inset-0">
                <img
                  src={activeItem.image1200}
                  srcSet={`${activeItem.image800} 800w, ${activeItem.image1200} 1200w`}
                  sizes="50vw"
                  alt={activeItem.imageAlt}
                  decoding="async"
                  width={1200}
                  height={750}
                  className="w-full h-full object-cover"
                />
                <div aria-hidden="true" className="card-overlay-scrim absolute inset-0" />
              </div>

              {/* Bold Editorial Text Overlay + Immediate Order CTA */}
              <div
                key={`${activeItem.id}-copy`}
                className="panel-swap absolute inset-x-0 bottom-0 p-8 z-10 flex flex-col items-start gap-4"
              >
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#D4B483]">
                  0{activeIdx + 1} / 04 · {activeItem.overlayTag}
                </span>
                <h3 className="font-display-tight text-4xl xl:text-5xl font-extrabold uppercase text-white">
                  {activeItem.title}
                </h3>
                <button
                  type="button"
                  onClick={() => onOrderCategory(activeItem.category)}
                  className="group btn-tactile inline-flex items-center gap-2.5 rounded-[4px] bg-[#1D4ED8] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#1E40AF] cursor-pointer"
                >
                  <span>Order / Quote {activeItem.shortLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Full-Bleed Editorial Image Panels */}
        <div className="lg:hidden mt-8 space-y-6">
          {items.map((item, idx) => (
            <article
              key={item.id}
              className="rounded-[6px] overflow-hidden bg-[#0B0F17] text-white"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={item.image800}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={500}
                  className="w-full h-full object-cover"
                />
                <div aria-hidden="true" className="card-overlay-scrim absolute inset-0" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#D4B483]">
                    0{idx + 1} · {item.overlayTag}
                  </p>
                  <h3 className="mt-1 font-display-tight text-3xl font-extrabold uppercase text-white">
                    {item.title}
                  </h3>
                </div>
              </div>
              <div className="p-5 space-y-4">
                <p className="text-sm leading-relaxed text-[#D1D5DB]">{item.description}</p>
                <ul className="space-y-1.5 text-sm text-white">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[#60A5FA] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => onOrderCategory(item.category)}
                  className="btn-tactile w-full inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#1D4ED8] px-5 py-3 text-sm font-bold text-white cursor-pointer"
                >
                  <span>Order / Quote</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
