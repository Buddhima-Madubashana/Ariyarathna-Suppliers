import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Droplets } from 'lucide-react';
import { siteContent, type QuoteCategory } from '../data/siteContent';
import { EditorialReveal } from './EditorialReveal';

gsap.registerPlugin(ScrollTrigger);

interface FilterMediaShowcaseProps {
  onQuoteFilterMedia: (category: QuoteCategory) => void;
  reducedMotion?: boolean;
}

export const FilterMediaShowcase: React.FC<FilterMediaShowcaseProps> = ({
  onQuoteFilterMedia,
  reducedMotion = false,
}) => {
  const layers = siteContent.filterMedia.layers;
  const [selectedId, setSelectedId] = useState<string>(layers[0].id);
  const [flowProgress, setFlowProgress] = useState<number>(reducedMotion ? 1 : 0.12);

  const sectionRef = useRef<HTMLElement | null>(null);
  const selectedLayer = layers.find((l) => l.id === selectedId) ?? layers[0];

  useEffect(() => {
    if (reducedMotion) {
      setFlowProgress(1);
      return;
    }
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 72%',
        end: 'bottom 42%',
        scrub: 0.45,
        onUpdate: (self) => {
          if (!self.isActive) return;
          const p = Math.max(0.06, Math.min(1, self.progress));
          setFlowProgress((prev) => (Math.abs(prev - p) < 0.004 ? prev : p));
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const clarityLabel =
    flowProgress < 0.3
      ? 'Turbid Intake Entering Bed'
      : flowProgress < 0.78
        ? 'Percolating Through Graded Media'
        : 'Clarified Water Reaching Outlet';

  // Per-layer saturation level based on scroll-driven water percolation front
  const getLayerFill = (idx: number) => {
    const layerStart = idx * 0.16 + 0.08;
    const layerSpan = 0.2;
    return Math.max(0, Math.min(1, (flowProgress - layerStart) / layerSpan));
  };

  const outletClarity = Math.max(0, Math.min(1, (flowProgress - 0.68) / 0.32));

  return (
    <section
      id="filter-media"
      ref={sectionRef}
      aria-labelledby="filter-media-heading"
      className="relative bg-[#141312] text-[#F4F0E8] mineral-grain py-28 sm:py-36 lg:py-44"
    >
      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Editorial Statement Header */}
        <div className="mb-16 sm:mb-20 lg:mb-24">
          <EditorialReveal reducedMotion={reducedMotion} as="header" className="max-w-5xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#2FA7A0] mb-6 sm:mb-8">
              {siteContent.filterMedia.eyebrow}
            </p>
            <h2 id="filter-media-heading" className="editorial-statement text-[#F4F0E8]">
              Engineered Layers for{' '}
              <span className="text-[#2FA7A0]">Clearer</span>{' '}
              Water.
            </h2>
          </EditorialReveal>

          <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <EditorialReveal
              as="p"
              reducedMotion={reducedMotion}
              delayMs={80}
              className="lg:col-span-8 editorial-lead text-[#F4F0E8]/80 max-w-[44ch]"
            >
              {siteContent.filterMedia.subtitle}
            </EditorialReveal>

            <div className="lg:col-span-4 flex lg:justify-end">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D9B98A] border-b border-[#D9B98A]/35 pb-1">
                {siteContent.filterMedia.diagramLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Cross-Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start border-t border-[#2E2B27] pt-12 sm:pt-16">
          {/* Left: Scroll-Driven Cutaway Chamber */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-[#2E2B27]">
              <div className="flex items-center gap-2.5">
                <span
                  className="w-2.5 h-2.5 rounded-full transition-colors duration-300"
                  style={{
                    backgroundColor: flowProgress > 0.72 ? '#2FA7A0' : '#B58A4A',
                  }}
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F4F0E8]/90">
                  {clarityLabel}
                </span>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8C8A85]">
                {siteContent.filterMedia.diagramLabel}
              </span>
            </div>

            {/* Interactive layered filter vessel */}
            <div className="relative mx-auto w-full max-w-[600px]">
              {/* Top drip intake chamber */}
              <div className="relative h-16 rounded-t-[4px] border-x border-t border-[#8C8A85]/45 bg-[#1A1816] overflow-hidden flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 transition-all duration-150"
                  style={{
                    height: `${Math.round(42 + flowProgress * 38)}%`,
                    background:
                      'linear-gradient(180deg, rgba(168,128,68,0.62) 0%, rgba(138,101,50,0.78) 100%)',
                  }}
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 64"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                >
                  {[54, 120, 186].map((x, idx) => {
                    const dropOffset = ((flowProgress * 3.2 + idx * 0.34) % 1) * 44;
                    return (
                      <ellipse
                        key={x}
                        cx={x}
                        cy={8 + dropOffset}
                        rx="3.2"
                        ry="5.5"
                        fill="#D4A96A"
                        fillOpacity="0.85"
                      />
                    );
                  })}
                </svg>
                <span className="relative z-10 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F4F0E8] px-2.5 py-0.5 rounded bg-[#141312]/72 border border-[#D9B98A]/25">
                  Cloudy Raw Water Intake
                </span>
              </div>

              {/* 5 Interactive Filter Media Strata with live water percolation */}
              <div
                role="listbox"
                aria-label="Water filtration bed layers"
                className="relative border-x border-[#8C8A85]/45 divide-y divide-[#141312]/65"
              >
                {layers.map((layer, idx) => {
                  const isSelected = layer.id === selectedLayer.id;
                  const fillAmt = getLayerFill(idx);

                  const grainPattern =
                    layer.grainVisual === 'fine-sand'
                      ? 'radial-gradient(circle, rgba(20,19,18,0.22) 1px, transparent 1px)'
                      : layer.grainVisual === 'coarse-sand'
                        ? 'radial-gradient(circle, rgba(20,19,18,0.28) 1.5px, transparent 1.5px)'
                        : layer.grainVisual === 'fine-gravel'
                          ? 'radial-gradient(circle, rgba(20,19,18,0.34) 2.5px, transparent 2.5px)'
                          : layer.grainVisual === 'coarse-gravel'
                            ? 'radial-gradient(ellipse, rgba(20,19,18,0.38) 4px, transparent 4px)'
                            : 'radial-gradient(ellipse, rgba(20,19,18,0.45) 6px, transparent 6px)';

                  const grainSize =
                    layer.grainVisual === 'fine-sand'
                      ? '6px 6px'
                      : layer.grainVisual === 'coarse-sand'
                        ? '9px 9px'
                        : layer.grainVisual === 'fine-gravel'
                          ? '13px 13px'
                          : layer.grainVisual === 'coarse-gravel'
                            ? '19px 15px'
                            : '26px 20px';

                  const waterTint =
                    idx === 0
                      ? 'rgba(154, 114, 58, 0.44)'
                      : idx === 1
                        ? 'rgba(130, 124, 84, 0.38)'
                        : idx === 2
                          ? 'rgba(84, 148, 134, 0.36)'
                          : idx === 3
                            ? 'rgba(54, 162, 154, 0.42)'
                            : 'rgba(47, 167, 160, 0.52)';

                  return (
                    <button
                      key={layer.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setSelectedId(layer.id)}
                      onFocus={() => setSelectedId(layer.id)}
                      onClick={() => setSelectedId(layer.id)}
                      className={`group relative w-full text-left px-4 sm:px-5 py-4 sm:py-5 transition-all cursor-pointer flex items-center justify-between gap-4 overflow-hidden ${
                        isSelected
                          ? 'ring-2 ring-inset ring-[#2FA7A0] brightness-110'
                          : 'opacity-88 hover:opacity-100'
                      }`}
                      style={{
                        backgroundColor: layer.fillColor,
                        backgroundImage: grainPattern,
                        backgroundSize: grainSize,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 pointer-events-none transition-[height] duration-150"
                        style={{
                          height: `${Math.round(fillAmt * 100)}%`,
                          background: `linear-gradient(180deg, ${waterTint} 0%, ${waterTint} 100%)`,
                        }}
                      />

                      <span
                        aria-hidden="true"
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-14 sm:w-20 pointer-events-none transition-[height,opacity] duration-150"
                        style={{
                          height: `${Math.round(fillAmt * 100)}%`,
                          opacity: fillAmt > 0.05 ? 0.9 : 0,
                          background:
                            idx < 2
                              ? 'linear-gradient(180deg, rgba(182,138,74,0.45), rgba(114,154,132,0.4))'
                              : 'linear-gradient(180deg, rgba(47,167,160,0.45), rgba(86,216,208,0.58))',
                        }}
                      />

                      <span className="relative z-10 inline-flex items-center gap-3">
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-[2px] bg-[#141312]/85 text-[#F4F0E8]">
                          0{layer.order}
                        </span>
                        <span className="font-display-tight text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#141312] bg-[#F4F0E8]/92 px-2.5 py-0.5 rounded-[2px]">
                          {layer.name}
                        </span>
                      </span>

                      <span className="relative z-10 hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.12em] px-2 py-1 rounded-[2px] bg-[#141312]/85 text-[#D9B98A]">
                        {isSelected ? 'Selected' : 'Inspect'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Clarified outlet chamber */}
              <div className="relative h-16 rounded-b-[4px] border-x border-b border-[#2FA7A0]/65 bg-[#1A1816] overflow-hidden flex items-center justify-center gap-2">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 transition-all duration-200"
                  style={{
                    height: `${Math.round(25 + outletClarity * 75)}%`,
                    background:
                      'linear-gradient(180deg, rgba(47,167,160,0.45) 0%, rgba(47,167,160,0.82) 100%)',
                  }}
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 64"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  style={{ opacity: Math.max(0.25, outletClarity) }}
                >
                  {[70, 120, 170].map((x, idx) => {
                    const y = ((flowProgress * 4 + idx * 0.25) % 1) * 48;
                    return (
                      <line
                        key={x}
                        x1={x}
                        y1={y}
                        x2={x}
                        y2={y + 14}
                        stroke="#A8F0EB"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    );
                  })}
                </svg>
                <div className="relative z-10 inline-flex items-center gap-2 px-3 py-1 rounded bg-[#141312]/65 border border-[#2FA7A0]/40">
                  <Droplets className="w-4 h-4 text-[#2FA7A0]" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F0E8] font-medium">
                    Clear Purified Outflow
                  </span>
                </div>
              </div>
            </div>

            {/* Scroll clarity meter */}
            <div className="mt-6 space-y-2 max-w-[600px] mx-auto w-full">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[#8C8A85]">
                <span>Turbid Intake</span>
                <span className="text-[#2FA7A0]">Clear Water</span>
              </div>
              <div className="h-[3px] w-full bg-[#2E2B27] overflow-hidden">
                <div
                  className="h-full transition-[width] duration-150"
                  style={{
                    width: `${Math.round(flowProgress * 100)}%`,
                    background: 'linear-gradient(90deg, #B58A4A 0%, #2FA7A0 100%)',
                  }}
                />
              </div>
              <p className="text-center font-mono text-[11px] uppercase tracking-[0.1em] text-[#8C8A85] pt-1">
                {siteContent.filterMedia.interactionHint}
              </p>
            </div>
          </div>

          {/* Right: Editorial Active Layer Detail Column */}
          <div className="lg:col-span-5 flex flex-col justify-between lg:pt-1">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#2E2B27]">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#2FA7A0]">
                  {selectedLayer.depthLabel}
                </span>
                <span className="font-mono text-xs text-[#8C8A85]">
                  0{selectedLayer.order} / 0{layers.length}
                </span>
              </div>

              <h3 className="mt-8 font-display-tight text-4xl sm:text-5xl font-extrabold uppercase text-[#F4F0E8]">
                {selectedLayer.name}
              </h3>

              <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-[#D9B98A]">
                {selectedLayer.role}
              </p>

              <p className="mt-6 text-lg sm:text-xl leading-relaxed text-[#F4F0E8]/82">
                {selectedLayer.useCase}
              </p>

              {/* Minimal ruled layer list */}
              <div className="mt-10 pt-6 border-t border-[#2E2B27]">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C8A85] mb-3">
                  Select a filter layer
                </p>
                <div className="divide-y divide-[#2E2B27] border-y border-[#2E2B27]">
                  {layers.map((layer) => {
                    const active = layer.id === selectedLayer.id;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => setSelectedId(layer.id)}
                        className={`w-full py-3 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                          active
                            ? 'text-[#2FA7A0]'
                            : 'text-[#F4F0E8]/70 hover:text-[#F4F0E8]'
                        }`}
                      >
                        <span className="inline-flex items-baseline gap-3">
                          <span className="font-mono text-xs text-[#8C8A85]">
                            0{layer.order}
                          </span>
                          <span className="text-sm sm:text-base font-medium">
                            {layer.name}
                          </span>
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                          {active ? 'Active' : ''}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6">
              <button
                type="button"
                onClick={() => onQuoteFilterMedia('Filter Media')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-[4px] bg-[#D9B98A] px-7 py-4 text-sm font-bold uppercase tracking-[0.06em] text-[#141312] hover:bg-[#e5c99f] transition-colors cursor-pointer"
              >
                <span>{siteContent.filterMedia.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <p className="mt-4 text-sm text-[#8C8A85] leading-relaxed max-w-md">
                Available in standard and custom sieve sizes for municipal water boards, industrial plants, and residential purifiers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
