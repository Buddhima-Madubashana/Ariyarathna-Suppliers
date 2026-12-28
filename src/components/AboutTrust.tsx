import React from 'react';
import { siteContent } from '../data/siteContent';
import { EditorialReveal } from './EditorialReveal';

interface AboutTrustProps {
  reducedMotion?: boolean;
}

const BODY_SEGMENTS = [
  'Based in Modarawaththa, Nawagamuwa, Ariyarathna Suppliers & Construction (Pvt) Ltd has spent more than three decades supplying high-grade building materials and specialized filtration media to contractors, water-treatment facilities, and homeowners.',
  'As an approved supplier registered with both the Construction Industry Development Authority (CIDA) and the National Water Supply & Drainage Board, we provide consistent material grading, custom sizing, and dependable islandwide delivery.',
];

// Prioritize CIDA and NWSDB registrations at the top of the ruled list
const ORDERED_CREDENTIALS = [
  siteContent.about.trustBadges.find((b) => b.id === 'cida'),
  siteContent.about.trustBadges.find((b) => b.id === 'nwsdb'),
  siteContent.about.trustBadges.find((b) => b.id === 'experience'),
  siteContent.about.trustBadges.find((b) => b.id === 'grading'),
].filter((item): item is NonNullable<typeof item> => Boolean(item));

export const AboutTrust: React.FC<AboutTrustProps> = ({ reducedMotion = false }) => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[#F4F0E8] text-[#141312] mineral-grain py-28 sm:py-36 lg:py-44"
    >
      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Eyebrow + Oversized Statement Heading with one highlighted word */}
        <EditorialReveal reducedMotion={reducedMotion} as="header" className="max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8F6B36] font-medium mb-6 sm:mb-8">
            {siteContent.about.eyebrow}
          </p>

          <h2 id="about-heading" className="editorial-statement text-[#141312]">
            Over 30 Years of{' '}
            <span className="text-[#1C7570]">Trusted</span>{' '}
            Supply.
          </h2>
        </EditorialReveal>

        {/* Generous Editorial Paragraphs */}
        <div className="mt-14 sm:mt-20 lg:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#52504C] leading-relaxed">
              Modarawaththa, Nawagamuwa
              <br />
              Islandwide Material Dispatch
            </p>
          </div>

          <div className="lg:col-span-9 max-w-[44ch] lg:max-w-[52ch] space-y-8">
            {BODY_SEGMENTS.map((segment, index) => (
              <EditorialReveal
                key={index}
                as="p"
                reducedMotion={reducedMotion}
                delayMs={index * 90}
                className={`editorial-lead ${
                  index === 0 ? 'text-[#141312]' : 'text-[#3A3834]'
                }`}
              >
                {segment}
              </EditorialReveal>
            ))}
          </div>
        </div>

        {/* Simple Ruled List for CIDA & NWSDB Registrations and Core Credentials */}
        <div className="mt-20 sm:mt-28 lg:mt-32">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8F6B36] font-medium">
              Registrations &amp; Standards
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#52504C]">
              CIDA &amp; NWSDB Approved Supplier
            </p>
          </div>

          <ul
            aria-label="Registrations and qualifications"
            className="border-y border-[#141312]/16 divide-y divide-[#141312]/16"
          >
            {ORDERED_CREDENTIALS.map((item, idx) => (
              <li key={item.id}>
                <EditorialReveal
                  reducedMotion={reducedMotion}
                  delayMs={idx * 60}
                  className="py-7 sm:py-9 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
                >
                  <span className="md:col-span-2 font-mono text-xs uppercase tracking-[0.16em] text-[#8F6B36]">
                    0{idx + 1}
                  </span>
                  <h3 className="md:col-span-4 font-display-tight text-3xl sm:text-4xl font-bold uppercase text-[#141312]">
                    {item.title}
                  </h3>
                  <p className="md:col-span-6 text-base sm:text-lg leading-relaxed text-[#464440]">
                    {item.description}
                  </p>
                </EditorialReveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
