import React from 'react';
import { ArrowRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';

interface SpecificationsSectionProps {
  onRequestSpecQuote: (quoteLabel: string) => void;
}

export const SpecificationsSection: React.FC<SpecificationsSectionProps> = ({
  onRequestSpecQuote,
}) => {
  const { sieveSchedule, packagingSchedule } = siteContent.specifications;
  const filterMediaQuoteLabel = siteContent.productCategories[0].quoteLabel;

  return (
    <section
      id="specifications"
      aria-labelledby="specifications-heading"
      className="py-24 bg-[#EFECE6] border-b border-[#DCD7CD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#B45309]">
              Technical Schedule
            </p>
            <h2
              id="specifications-heading"
              className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1A1918]"
            >
              Grading &amp; Packaging Specifications
            </h2>
            <p className="mt-3 text-base text-[#57534E] leading-[1.6]">
              Screened to National Water Supply &amp; Drainage Board (NWSDB)
              filtration standards and supplied under{' '}
              <span className="font-mono text-sm text-[#1A1918]">
                {siteContent.company.cidaMeta}
              </span>
              .
            </p>
          </div>

          <button
            type="button"
            onClick={() => onRequestSpecQuote(filterMediaQuoteLabel)}
            className="self-start lg:self-auto inline-flex items-center justify-center gap-2 border border-[#DCD7CD] bg-[#F8F7F4] hover:border-[#1E3F32] text-[#1A1918] rounded-[6px] px-5 py-3 text-sm font-medium min-h-[48px] transition-colors cursor-pointer shrink-0"
          >
            <span>Request Tender / Spec Quote</span>
            <ArrowRight size={15} aria-hidden="true" className="text-[#1E3F32]" />
          </button>
        </div>

        <div className="mt-12 space-y-10">
          {/* Schedule 01: Filter Media Sieve Grading */}
          <div className="overflow-x-auto border border-[#DCD7CD] rounded-[6px] bg-[#F8F7F4]">
            <table className="w-full border-collapse text-left min-w-[640px]">
              <caption className="text-left px-5 py-4 border-b border-[#DCD7CD] bg-[#EFECE6]/60">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#1A1918]">
                    Schedule 01 — Filter Media Sieve Grading
                  </span>
                  <span className="font-mono text-xs text-[#57534E]">
                    NWSDB COMPLIANT · 0.4–16.0 MM RANGE
                  </span>
                </div>
              </caption>
              <thead>
                <tr className="border-b border-[#DCD7CD] bg-[#F8F7F4]">
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono text-xs uppercase tracking-[0.08em] font-medium text-[#57534E]"
                  >
                    Media Grade
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono text-xs uppercase tracking-[0.08em] font-medium text-[#57534E]"
                  >
                    Sieve Size
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono text-xs uppercase tracking-[0.08em] font-medium text-[#57534E]"
                  >
                    Filtration Role
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono text-xs uppercase tracking-[0.08em] font-medium text-[#57534E]"
                  >
                    Primary Application
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCD7CD]">
                {sieveSchedule.map((row) => (
                  <tr
                    key={row.grade}
                    className="hover:bg-[#EFECE6]/40 transition-colors"
                  >
                    <th
                      scope="row"
                      className="px-5 py-4 text-sm font-medium text-[#1A1918] whitespace-nowrap"
                    >
                      {row.grade}
                    </th>
                    <td className="px-5 py-4 font-mono text-sm font-medium text-[#1E3F32] whitespace-nowrap">
                      {row.sizeMm}
                    </td>
                    <td className="px-5 py-4 text-sm text-[#1A1918]">
                      {row.role}
                    </td>
                    <td className="px-5 py-4 text-sm text-[#57534E]">
                      {row.application}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Schedule 02: Construction Packaging & Dispatch Units */}
          <div className="overflow-x-auto border border-[#DCD7CD] rounded-[6px] bg-[#F8F7F4]">
            <table className="w-full border-collapse text-left min-w-[640px]">
              <caption className="text-left px-5 py-4 border-b border-[#DCD7CD] bg-[#EFECE6]/60">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#1A1918]">
                    Schedule 02 — Construction Packaging &amp; Dispatch Units
                  </span>
                  <span className="font-mono text-xs text-[#57534E]">
                    16 KG / 35 KG BAGS · BULK TIPPERS · FLEET
                  </span>
                </div>
              </caption>
              <thead>
                <tr className="border-b border-[#DCD7CD] bg-[#F8F7F4]">
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono text-xs uppercase tracking-[0.08em] font-medium text-[#57534E]"
                  >
                    Supply Unit
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono text-xs uppercase tracking-[0.08em] font-medium text-[#57534E]"
                  >
                    Standard Measure
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono text-xs uppercase tracking-[0.08em] font-medium text-[#57534E]"
                  >
                    Materials Supplied
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono text-xs uppercase tracking-[0.08em] font-medium text-[#57534E]"
                  >
                    Dispatch &amp; Handling
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCD7CD]">
                {packagingSchedule.map((row) => (
                  <tr
                    key={row.unit}
                    className="hover:bg-[#EFECE6]/40 transition-colors"
                  >
                    <th
                      scope="row"
                      className="px-5 py-4 text-sm font-medium text-[#1A1918] whitespace-nowrap"
                    >
                      {row.unit}
                    </th>
                    <td className="px-5 py-4 font-mono text-sm font-medium text-[#1E3F32] whitespace-nowrap">
                      {row.measure}
                    </td>
                    <td className="px-5 py-4 text-sm text-[#1A1918]">
                      {row.materials}
                    </td>
                    <td className="px-5 py-4 text-sm text-[#57534E]">
                      {row.dispatch}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-6 font-mono text-xs text-[#57534E]">
          Note: Custom sieve tolerances, sample verification bags, and formal
          institutional quotations are available from our Nawagamuwa yard desk.
        </p>
      </div>
    </section>
  );
};
