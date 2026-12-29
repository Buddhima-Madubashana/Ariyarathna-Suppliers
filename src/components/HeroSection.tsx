import React from 'react';
import { ArrowRight, Phone, Star } from 'lucide-react';
import { siteContent } from '../data/siteContent';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onRequestQuote }) => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-[#F8F7F4] text-[#1A1918]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-10 sm:gap-12 lg:gap-14 items-center">
          {/* Left Column (60%) */}
          <div>
            <div className="inline-flex items-center gap-2 border border-[#DCD7CD] bg-[#EFECE6] rounded-[6px] px-3 py-1.5 font-mono text-xs tracking-[0.12em] uppercase text-[#1A1918]">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-[1px] bg-[#B45309] shrink-0"
              />
              <span>{siteContent.hero.eyebrow}</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-6 font-[family-name:var(--font-heading,'Plus_Jakarta_Sans',sans-serif)] font-bold tracking-[-0.025em] leading-[1.08] text-[#1A1918] text-4xl sm:text-5xl lg:text-[3.35rem] text-balance"
            >
              {siteContent.hero.headline}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#57534E] leading-[1.6] max-w-2xl">
              {siteContent.hero.description}
            </p>

            {/* Primary & Secondary Action Row */}
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center justify-center gap-2 bg-[#1E3F32] hover:bg-[#163026] text-[#F8F7F4] rounded-[6px] px-6 py-3.5 text-sm sm:text-base font-medium min-h-[48px] transition-colors cursor-pointer"
              >
                <span>{siteContent.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href={siteContent.company.primaryPhoneTel}
                className="inline-flex items-center justify-center gap-2.5 font-mono text-sm font-medium border border-[#DCD7CD] bg-[#F8F7F4] hover:border-[#1A1918] text-[#1A1918] rounded-[6px] px-5 py-3.5 min-h-[48px] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#57534E] shrink-0" aria-hidden="true" />
                <span>{siteContent.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Google Rating Trust Pill */}
            <div className="mt-7">
              <a
                href="#reviews"
                className="inline-flex items-center gap-2.5 border border-[#DCD7CD] bg-[#EFECE6] hover:border-[#B45309] rounded-[6px] px-3.5 py-2 text-sm text-[#1A1918] transition-colors"
              >
                <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#1A1918]">
                  <span>{siteContent.company.googleRating}</span>
                  <Star
                    className="w-3.5 h-3.5 fill-[#B45309] text-[#B45309] shrink-0"
                    aria-hidden="true"
                  />
                </span>
                <span aria-hidden="true" className="h-3.5 w-px bg-[#DCD7CD]" />
                <span className="font-mono text-xs text-[#57534E]">
                  on Google &bull; {siteContent.company.googleReviewCount} Verified Reviews
                </span>
              </a>
            </div>
          </div>

          {/* Right Column (40%) */}
          <figure className="relative aspect-[4/5] w-full max-w-md lg:max-w-none mx-auto border border-[#DCD7CD] rounded-[6px] bg-[#EFECE6] p-2">
            <div className="relative h-full w-full overflow-hidden rounded-[4px] border border-[#DCD7CD]/80 bg-[#EFECE6]">
              <img
                src={siteContent.hero.image}
                alt={siteContent.hero.imageAlt}
                width={960}
                height={1200}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <figcaption className="absolute inset-x-3 bottom-3 bg-[#F8F7F4]/95 border border-[#DCD7CD] rounded-[4px] px-3.5 py-2.5 flex flex-col gap-0.5">
                <span className="font-mono text-xs text-[#1A1918] leading-snug">
                  {siteContent.hero.caption}
                </span>
                <span className="font-mono text-[11px] text-[#57534E] leading-snug">
                  {siteContent.company.coordinates.display}
                </span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
};
