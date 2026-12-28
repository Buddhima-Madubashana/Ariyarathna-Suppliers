import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  lightSurface?: boolean;
}

/**
 * Geometric architectural monogram + wordmark placeholder for
 * Ariyarathna Suppliers & Construction (Pvt) Ltd.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  compact = false,
  lightSurface = false,
}) => {
  const primaryText = lightSurface ? 'text-[#141312]' : 'text-[#F4F0E8]';
  const secondaryText = lightSurface ? 'text-[#52504C]' : 'text-[#8C8A85]';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="4"
          fill={lightSurface ? '#141312' : '#1E1C1A'}
          stroke="#D9B98A"
          strokeOpacity="0.35"
          strokeWidth="2"
        />
        <path
          d="M32 11L51 47H42.8L32 26.2L21.2 47H13L32 11Z"
          fill="#D9B98A"
        />
        <path d="M24.2 43H39.8L43 49.5H21L24.2 43Z" fill="#2FA7A0" />
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display-tight text-xl sm:text-2xl font-extrabold uppercase tracking-[0.04em] ${primaryText}`}
          >
            Ariyarathna
          </span>
          <span
            className={`font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] mt-0.5 ${secondaryText}`}
          >
            Suppliers &amp; Construction
          </span>
        </span>
      )}
    </span>
  );
};
