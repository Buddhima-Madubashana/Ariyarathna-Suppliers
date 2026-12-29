import React, { useState, useEffect, useRef } from 'react';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import { siteContent, type QuoteCategory } from '../data/siteContent';

interface FilterMediaShowcaseProps {
  onQuoteFilterMedia: (category: QuoteCategory) => void;
  reducedMotion?: boolean;
}

// Deterministic particle lanes for live GPU percolation flow (zero JS rAF loop!)
const DROPS = [
  { x: 12, dur: 3.9, delay: 0.0, size: 7 },
  { x: 24, dur: 4.4, delay: 1.1, size: 5 },
  { x: 35, dur: 3.6, delay: 2.0, size: 6 },
  { x: 47, dur: 4.8, delay: 0.4, size: 7 },
  { x: 58, dur: 4.1, delay: 1.7, size: 5 },
  { x: 69, dur: 3.7, delay: 2.7, size: 6 },
  { x: 80, dur: 4.5, delay: 0.8, size: 7 },
  { x: 89, dur: 4.0, delay: 2.3, size: 5 },
  { x: 18, dur: 4.7, delay: 3.1, size: 6 },
  { x: 41, dur: 3.8, delay: 1.4, size: 5 },
  { x: 64, dur: 4.6, delay: 0.2, size: 6 },
  { x: 75, dur: 4.2, delay: 1.9, size: 5 },
];

/**
 * Geometric SVG grain-scale cross-section showing relative physical particle packing
 * from fine silica sand (0.4-0.8 mm) down to rounded support pebbles (8-16 mm).
 */
const GrainScaleVisual: React.FC<{ order: number }> = ({ order }) => {
  const configs: Record<number, { r: number; gap: number; color: string; label: string }> = {
    1: { r: 2.8, gap: 9, color: '#D4B483', label: 'Fine crystalline silica packing' },
    2: { r: 4.6, gap: 14, color: '#BA9662', label: 'Coarse graded percolation sand' },
    3: { r: 7.2, gap: 20, color: '#94A3B8', label: 'Uniform transition gravel' },
    4: { r: 10.5, gap: 27, color: '#60A5FA', label: 'Open-void flow distribution gravel' },
    5: { r: 14.5, gap: 36, color: '#3B82F6', label: 'Rounded underdrain support pebbles' },
  };
  const cfg = configs[order] ?? configs[1];
  const circles: { cx: number; cy: number }[] = [];
  let row = 0;
  for (let y = cfg.r + 6; y < 86 - cfg.r * 0.4; y += cfg.gap * 0.88) {
    const offset = row % 2 === 1 ? cfg.gap * 0.5 : 0;
    for (let x = cfg.r + 8 + offset; x < 304 - cfg.r * 0.5; x += cfg.gap) {
      circles.push({ cx: x, cy: y });
    }
    row += 1;
  }

  return (
    <div className="rounded-[4px] border border-[#1F2937] bg-[#0B0F17] p-3">
      <svg
        viewBox="0 0 312 90"
        className="w-full h-20"
        role="img"
        aria-label={`Illustrative grain packing diagram: ${cfg.label}`}
      >
        {circles.map((c, idx) => (
          <circle
            key={idx}
            cx={c.cx}
            cy={c.cy}
            r={cfg.r}
            fill={cfg.color}
            fillOpacity={0.78 - (idx % 3) * 0.14}
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="0.6"
          />
        ))}
      </svg>
      <p className="mt-2 text-xs text-[#9CA3AF]">{cfg.label} (illustrative scale)</p>
    </div>
  );
};

export const FilterMediaShowcase: React.FC<FilterMediaShowcaseProps> = ({
  onQuoteFilterMedia,
  reducedMotion = false,
}) => {
  const layers = siteContent.filterMedia.layers;
  const [selectedId, setSelectedId] = useState<string>(layers[0].id);
  const [paused, setPaused] = useState(reducedMotion);
  const [inView, setInView] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const selectedLayer = layers.find((l) => l.id === selectedId) ?? layers[0];

  // Auto-pause ambient CSS stream when off-screen so idle pages spend zero GPU work
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { rootMargin: '120px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const streamActive = inView && !paused && !reducedMotion;

  return (
    <section
      id="filter-media"
      ref={sectionRef}
      aria-labelledby="filter-media-heading"
      className="relative bg-[#0B0F17] text-[#F4F6FA] blueprint-grid-dark py-20 sm:py-28 lg:py-32 border-t border-[#1F2937] overflow-hidden"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 sm:mb-14">
          <header className="max-w-3xl">
            <p className="section-eyebrow text-[#60A5FA] mb-3">
              {siteContent.filterMedia.eyebrow}
            </p>
            <h2 id="filter-media-heading" className="section-heading text-white">
              {siteContent.filterMedia.heading}
            </h2>
            <p className="mt-4 section-lead text-[#D1D5DB] max-w-[58ch]">
              {siteContent.filterMedia.subtitle}
            </p>
          </header>

          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="btn-tactile self-start md:self-auto inline-flex items-center gap-2 rounded-[4px] border border-[#2A3444] bg-[#111827] px-4 py-2 text-xs font-semibold text-[#E5E7EB] hover:border-[#60A5FA] cursor-pointer"
            >
              {paused ? (
                <>
                  <Play className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                  <span>Play flow</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#D4B483]" aria-hidden="true" />
                  <span>Pause flow</span>
                </>
              )}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Live Animated 5-Layer Percolation Vessel */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between text-xs font-semibold mb-3">
              <span className="inline-flex items-center gap-1.5 text-[#D4B483]">
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                Raw water intake (turbid)
              </span>
              <span className="text-[#60A5FA]">Clarified outlet (clear)</span>
            </div>

            <div
              className={`relative rounded-[6px] overflow-hidden border border-[#2A3444] flex items-stretch ${
                streamActive ? 'filter-stream-active' : 'filter-stream-paused'
              }`}
            >
              {/* Live Laboratory Sight-Glass Water Flow Column (pure GPU translate3d) */}
              <div
                aria-hidden="true"
                className="relative w-14 sm:w-20 shrink-0 overflow-hidden border-r border-white/15"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(212,180,131,0.34) 0%, rgba(148,163,184,0.22) 45%, rgba(29,78,216,0.42) 100%)',
                }}
              >
                {/* Horizontal layer measurement ticks */}
                <div className="absolute inset-0 flex flex-col justify-between py-2 pointer-events-none">
                  {[0, 1, 2, 3, 4].map((t) => (
                    <span key={t} className="block w-3 h-px bg-white/35 ml-1" />
                  ))}
                </div>
                {DROPS.map((d, i) => (
                  <span
                    key={i}
                    className="filter-drop absolute top-0 rounded-full"
                    style={{
                      left: `${(d.x % 72) + 14}%`,
                      width: `${d.size}px`,
                      height: `${d.size * 1.6}px`,
                      background:
                        'linear-gradient(180deg, rgba(255,255,255,0.95), rgba(96,165,250,0.9))',
                      boxShadow: '0 0 10px rgba(96,165,250,0.7)',
                      '--drop-dur': `${d.dur}s`,
                      '--drop-delay': `${d.delay}s`,
                    } as React.CSSProperties}
                  />
                ))}
              </div>

              {/* Interactive Strata Selector */}
              <div
                role="listbox"
                aria-label="Water filtration bed layers"
                className="flex-1 relative divide-y divide-[#0B0F17]/45"
              >
                {layers.map((layer) => {
                  const isSelected = layer.id === selectedLayer.id;
                  const isLightFill = layer.order <= 2;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setSelectedId(layer.id)}
                      onFocus={() => setSelectedId(layer.id)}
                      onClick={() => setSelectedId(layer.id)}
                      className={`relative z-20 w-full text-left px-5 sm:px-6 py-5 sm:py-6 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-l-4 border-l-white brightness-[1.06]'
                          : 'border-l-4 border-l-transparent hover:brightness-[1.03]'
                      }`}
                      style={{
                        backgroundColor: layer.fillColor,
                        color: isLightFill ? '#0B0F17' : '#F4F6FA',
                      }}
                    >
                      <span
                        className={`flex items-baseline gap-3 min-w-0 transition-transform duration-200 ${
                          isSelected ? 'translate-x-1.5' : 'translate-x-0'
                        }`}
                      >
                        <span
                          className={`text-xs font-bold tabular-nums shrink-0 ${
                            isLightFill ? 'text-[#3B2E1A]' : 'text-[#D4B483]'
                          }`}
                        >
                          L{layer.order}
                        </span>
                        <span className="font-display-tight text-2xl sm:text-[1.75rem] font-extrabold uppercase truncate">
                          {layer.name}
                        </span>
                      </span>
                      <span
                        className={`text-xs sm:text-sm font-bold tabular-nums shrink-0 px-2.5 py-1 rounded-[3px] ${
                          isLightFill
                            ? 'bg-[#0B0F17]/12 text-[#0B0F17]'
                            : 'bg-white/12 text-white'
                        }`}
                      >
                        {layer.sizeRange}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-3 text-xs text-[#9CA3AF]">
              {siteContent.filterMedia.diagramNote}
            </p>
          </div>

          {/* Right: Engineering Detail Panel + Bespoke SVG Grain-Scale Graphic */}
          <div className="lg:col-span-5">
            <div className="border-t lg:border-t-0 lg:border-l border-[#1F2937] pt-8 lg:pt-1 lg:pl-10">
              <div key={selectedLayer.id} className="panel-swap space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#60A5FA] tabular-nums">
                    {selectedLayer.depthLabel} · {selectedLayer.sizeRange}
                  </p>
                  <h3 className="mt-2 font-display-tight text-4xl sm:text-5xl font-extrabold uppercase text-white">
                    {selectedLayer.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-[#D4B483]">
                    {selectedLayer.role}
                  </p>
                </div>

                <GrainScaleVisual order={selectedLayer.order} />

                <p className="text-sm sm:text-base leading-relaxed text-[#D1D5DB]">
                  {selectedLayer.useCase}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#1F2937]">
                <button
                  type="button"
                  onClick={() => onQuoteFilterMedia('Filter Media')}
                  className="group btn-tactile inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#1D4ED8] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#1E40AF] cursor-pointer"
                >
                  <span>{siteContent.filterMedia.ctaLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
