import React from 'react';

interface MaterialTransitionProps {
  variant: 'sand-dissolve' | 'water-wipe' | 'quarry-cut';
  from: 'dark' | 'light';
  to: 'dark' | 'light';
  reducedMotion?: boolean;
}

/**
 * Quiet architectural hairline divider marking surface tone transitions
 * without visual clutter, keeping editorial rhythm clean and spacious.
 */
export const MaterialTransition: React.FC<MaterialTransitionProps> = ({
  variant,
  to,
}) => {
  const isToDark = to === 'dark';

  return (
    <div
      aria-hidden="true"
      data-transition={variant}
      className={`w-full ${isToDark ? 'bg-[#141312]' : 'bg-[#F4F0E8]'}`}
    >
      <div
        className={`h-px w-full ${
          isToDark ? 'bg-[#2E2B27]' : 'bg-[#141312]/12'
        }`}
      />
    </div>
  );
};
