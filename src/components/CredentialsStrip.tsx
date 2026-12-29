import React from 'react';
import { siteContent } from '../data/siteContent';

const CELL_BORDER_CLASSES = [
  'sm:pr-6 lg:pr-7',
  'border-t border-[#DCD7CD] sm:border-t-0 sm:border-l sm:pl-6 lg:px-7',
  'border-t border-[#DCD7CD] sm:pr-6 lg:border-t-0 lg:border-l lg:px-7',
  'border-t border-[#DCD7CD] sm:border-l sm:pl-6 lg:border-t-0 lg:pl-7',
] as const;

export const CredentialsStrip: React.FC = () => {
  return (
    <section
      aria-label="Company credentials"
      className="border-y border-[#DCD7CD] bg-[#EFECE6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {siteContent.credentials.map((item, idx) => (
            <li
              key={item.id}
              className={`py-6 sm:py-7 lg:py-8 flex flex-col justify-between ${
                CELL_BORDER_CLASSES[idx] ?? 'border-t border-[#DCD7CD] lg:border-t-0 lg:border-l lg:px-7'
              }`}
            >
              <span className="font-mono text-xs font-medium tracking-[0.08em] text-[#B45309]">
                {item.index}
              </span>
              <p className="mt-3 font-[family-name:var(--font-heading,'Plus_Jakarta_Sans',sans-serif)] text-2xl sm:text-[1.75rem] font-bold tracking-[-0.025em] leading-tight text-[#1A1918]">
                {item.value}
              </p>
              <p className="mt-1.5 text-sm text-[#57534E] leading-relaxed">
                {item.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
