import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
}

/**
 * Architectural river-stone & graded-strata "A" monogram for
 * Ariyarathna Suppliers & Construction (Pvt) Ltd.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false }) => {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0 rounded-[6px]"
      >
        <rect width="36" height="36" rx="6" fill="#1E3F32" />
        {/* Crisp architectural "A" frame representing structural elevation */}
        <path
          d="M18 7.5L27.5 24.8H23.3L18 14.9L12.7 24.8H8.5L18 7.5Z"
          fill="#F8F7F4"
        />
        {/* Graded-strata crossbar */}
        <rect x="12.6" y="19.6" width="10.8" height="2.4" fill="#F8F7F4" />
        {/* Warm terracotta earth baseline accent */}
        <rect x="8.5" y="27.4" width="19" height="2" rx="1" fill="#B45309" />
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-[family-name:var(--font-heading,'Plus_Jakarta_Sans',sans-serif)] text-[1.125rem] sm:text-[1.2rem] font-bold tracking-[-0.025em] text-[#1A1918]">
            Ariyarathna
          </span>
          <span className="mt-1 text-[11px] font-medium tracking-[0.01em] text-[#57534E]">
            Suppliers &amp; Construction
          </span>
        </span>
      )}
    </span>
  );
};
