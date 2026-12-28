import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { siteContent } from '../data/siteContent';

interface TipperTruckProgressProps {
  /** Current step 1, 2, or 3 */
  step: 1 | 2 | 3;
  reducedMotion?: boolean;
}

export const TipperTruckProgress: React.FC<TipperTruckProgressProps> = ({
  step,
  reducedMotion = false,
}) => {
  const truckBodyRef = useRef<SVGGElement | null>(null);
  const fillPercent = step === 1 ? 33 : step === 2 ? 66 : 100;

  // Subtle suspension settle whenever the user advances a step
  useEffect(() => {
    if (reducedMotion || !truckBodyRef.current) return;
    gsap.fromTo(
      truckBodyRef.current,
      { y: 0 },
      {
        y: 2.5,
        duration: 0.16,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut',
      }
    );
  }, [step, reducedMotion]);

  return (
    <div className="rounded-[6px] border border-[#2E2B27] bg-[#1A1816] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4 mb-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D9B98A]">
          Inquiry Progress
        </span>
        <span className="font-mono text-xs font-semibold text-[#2FA7A0]">
          Step {step} of 3 ({fillPercent}%)
        </span>
      </div>

      <svg
        viewBox="0 0 360 144"
        className="w-full h-auto"
        role="img"
        aria-label={`Tipper truck graphic showing inquiry step ${step} of 3 (${fillPercent}% complete)`}
      >
        <defs>
          <clipPath id="tipper-bed-clip">
            <polygon points="24,28 214,28 214,88 38,88" />
          </clipPath>
          <pattern id="tipper-grain" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="3" r="1" fill="#141312" fillOpacity="0.22" />
            <circle cx="7" cy="7" r="1.2" fill="#F4F0E8" fillOpacity="0.16" />
          </pattern>
        </defs>

        {/* Ground line */}
        <line x1="12" y1="124" x2="348" y2="124" stroke="#2E2B27" strokeWidth="2" />

        {/* Animated truck chassis + bed */}
        <g ref={truckBodyRef}>
          {/* Dynamic granular load fill inside bed (progress only) */}
          <g clipPath="url(#tipper-bed-clip)">
            {/* Stage 1 fill: Base stone layer */}
            <path
              d="M20,88 L20,66 Q75,58 130,65 T218,62 L218,88 Z"
              fill="#8C8A85"
              className="transition-all duration-500"
            />

            {/* Stage 2 fill: Mid graded sand */}
            <path
              d={
                step >= 2
                  ? 'M20,68 L20,46 Q85,38 140,46 T218,44 L218,68 Z'
                  : 'M20,92 L218,92 L218,96 L20,96 Z'
              }
              fill="#C7A26F"
              opacity={step >= 2 ? 0.96 : 0}
              className="transition-all duration-500"
            />

            {/* Stage 3 fill: Top silica crest */}
            <path
              d={
                step >= 3
                  ? 'M20,48 L20,28 Q95,16 155,26 T218,30 L218,48 Z'
                  : 'M20,92 L218,92 L218,96 L20,96 Z'
              }
              fill="#D9B98A"
              opacity={step >= 3 ? 1 : 0}
              className="transition-all duration-500"
            />

            {/* Granular texture overlay */}
            <rect
              x="20"
              y={step === 1 ? 60 : step === 2 ? 40 : 20}
              width="200"
              height="70"
              fill="url(#tipper-grain)"
              className="transition-all duration-500"
            />
          </g>

          {/* Tipper bed steel frame */}
          <polygon
            points="24,28 214,28 214,88 38,88"
            fill="none"
            stroke="#F4F0E8"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="78" y1="28" x2="82" y2="88" stroke="#F4F0E8" strokeOpacity="0.35" strokeWidth="1.5" />
          <line x1="130" y1="28" x2="132" y2="88" stroke="#F4F0E8" strokeOpacity="0.35" strokeWidth="1.5" />
          <line x1="180" y1="28" x2="180" y2="88" stroke="#F4F0E8" strokeOpacity="0.35" strokeWidth="1.5" />

          {/* Chassis beam */}
          <rect
            x="36"
            y="88"
            width="286"
            height="12"
            rx="2"
            fill="#2E2B27"
            stroke="#8C8A85"
            strokeWidth="1.5"
          />

          {/* Cab */}
          <path
            d="M224,88 L224,38 L286,38 L314,62 L322,88 Z"
            fill="#1E1C1A"
            stroke="#F4F0E8"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Windshield */}
          <polygon
            points="256,45 282,45 304,63 256,63"
            fill="#2FA7A0"
            fillOpacity={step === 3 ? 0.55 : 0.35}
            stroke="#2FA7A0"
            strokeWidth="1.5"
          />
          {/* Headlight accent */}
          <rect
            x="314"
            y="74"
            width="8"
            height="6"
            rx="1"
            fill={step === 3 ? '#2FA7A0' : '#D9B98A'}
          />
        </g>

        {/* Wheels (anchored on ground line) */}
        {[82, 160, 282].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="107" r="16" fill="#141312" stroke="#F4F0E8" strokeWidth="2.5" />
            <circle cx={cx} cy="107" r="7" fill="#2E2B27" stroke="#D9B98A" strokeWidth="1.5" />
          </g>
        ))}
      </svg>

      {/* Step progress bar + explicit disclaimer */}
      <div className="mt-3 h-1.5 w-full rounded-full bg-[#2E2B27] overflow-hidden">
        <div
          className="h-full bg-[#2FA7A0] transition-all duration-500"
          style={{ width: `${fillPercent}%` }}
        />
      </div>
      <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#8C8A85]">
        {siteContent.quote.truckNote}
      </p>
    </div>
  );
};
