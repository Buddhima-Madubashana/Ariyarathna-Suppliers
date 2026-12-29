import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  lightSurface?: boolean;
}

/**
 * Clean vector monogram honoring the official Ariyarathna Suppliers & Constructions
 * "AS · EST. 1994" royal cobalt emblem (no seasonal overlays).
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  compact = false,
  lightSurface = false,
}) => {
  const primaryText = lightSurface ? 'text-[#0F172A]' : 'text-[#F4F6FA]';
  const secondaryText = lightSurface ? 'text-[#475569]' : 'text-[#9CA3AF]';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width="38"
        height="38"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="10"
          fill={lightSurface ? '#FFFFFF' : '#121826'}
          stroke={lightSurface ? '#DCE2EC' : '#2A3444'}
          strokeWidth="2"
        />
        {/* Stylized geometric AS monogram matching official cobalt identity */}
        <path
          d="M11 43L25.5 14H32.2L22.2 33.5H40.5L38 39H19.4L17.4 43H11Z"
          fill="#1D4ED8"
        />
        <path
          d="M34.2 14H40.6L53 43H45.8L41.8 33.2H34.5L37.2 27.6H39.4L34.2 14Z"
          fill="#3B82F6"
        />
        <path
          d="M12 49.5H52"
          stroke="#D4B483"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <text
          x="32"
          y="58"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
          fontSize="7.2"
          fontWeight="700"
          letterSpacing="0.14em"
          fill={lightSurface ? '#0F172A' : '#D4B483'}
        >
          EST. 1994
        </text>
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display-tight text-[1.25rem] sm:text-[1.45rem] font-extrabold uppercase tracking-[0.025em] ${primaryText}`}
          >
            Ariyarathna
          </span>
          <span className={`text-[11px] font-medium mt-0.5 ${secondaryText}`}>
            Suppliers &amp; Constructions
          </span>
        </span>
      )}
    </span>
  );
};
