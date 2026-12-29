import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteContent, type QuoteCategory } from '../data/siteContent';

interface OtherServicesSectionProps {
  onSelectService: (category: QuoteCategory) => void;
}

export const OtherServicesSection: React.FC<OtherServicesSectionProps> = ({
  onSelectService,
}) => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#ECEFF4] text-[#0F172A] blueprint-grid-light py-20 sm:py-28 lg:py-32 border-t border-[#D5DCE6]"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 border-b border-[#0F172A]/15">
          <header className="lg:col-span-6">
            <p className="section-eyebrow text-[#1D4ED8] mb-3">
              {siteContent.otherServices.eyebrow}
            </p>
            <h2 id="services-heading" className="section-heading text-[#0F172A]">
              {siteContent.otherServices.heading}
            </h2>
          </header>

          <p className="lg:col-span-6 section-lead text-[#334155] max-w-[54ch]">
            {siteContent.otherServices.subtitle}
          </p>
        </div>

        {/* Full-Width Kinetic Service Ledger (zero generic icon cards) */}
        <ul className="divide-y divide-[#0F172A]/15 border-b border-[#0F172A]/15">
          {siteContent.otherServices.items.map((svc, idx) => (
            <li key={svc.id}>
              <button
                type="button"
                onClick={() => onSelectService(svc.category)}
                className="ledger-row ledger-row-light group w-full text-left py-7 sm:py-8 px-3 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-center transition-colors duration-300 cursor-pointer"
              >
                <span className="md:col-span-1 font-display-tight text-2xl sm:text-3xl font-extrabold text-[#1D4ED8] group-hover:text-[#D4B483] group-focus-visible:text-[#D4B483] transition-colors tabular-nums">
                  0{idx + 1}
                </span>

                <h3 className="md:col-span-4 font-display-tight text-2xl sm:text-3xl font-extrabold uppercase text-[#0F172A] group-hover:text-white group-focus-visible:text-white transition-colors">
                  {svc.title}
                </h3>

                <p className="md:col-span-5 text-sm sm:text-[0.95rem] leading-relaxed text-[#475569] group-hover:text-white/85 group-focus-visible:text-white/85 transition-colors">
                  {svc.description}
                </p>

                <span className="md:col-span-2 inline-flex md:justify-end items-center gap-1.5 text-sm font-bold text-[#1D4ED8] group-hover:text-[#60A5FA] group-focus-visible:text-[#60A5FA] transition-colors">
                  <span>{svc.ctaLabel}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                    aria-hidden="true"
                  />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
