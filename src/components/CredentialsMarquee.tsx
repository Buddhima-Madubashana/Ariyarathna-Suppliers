import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { siteContent } from '../data/siteContent';

export const CredentialsMarquee: React.FC = () => {
  const [paused, setPaused] = useState(false);
  const items = siteContent.credentialsTicker;

  return (
    <div
      aria-label="Verified company credentials"
      className="marquee-wrap relative bg-[#121826] border-y border-[#1F2937] py-3.5 overflow-hidden"
    >
      <div className="flex items-center">
        <div className="flex-1 overflow-hidden">
          <div
            className="marquee-track flex items-center gap-10 pr-10"
            data-paused={paused ? 'true' : 'false'}
          >
            {[...items, ...items].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                aria-hidden={idx >= items.length}
                className="shrink-0 inline-flex items-center gap-3 text-sm font-medium text-[#E5E7EB]"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#D4B483] shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Accessible Pause/Play control (WCAG 2.2.2) */}
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Play credential ticker' : 'Pause credential ticker'}
          className="btn-tactile shrink-0 ml-3 mr-4 sm:mr-6 inline-flex items-center justify-center w-8 h-8 rounded-[4px] border border-[#2A3444] bg-[#0B0F17] text-[#9CA3AF] hover:text-white hover:border-[#60A5FA] cursor-pointer"
        >
          {paused ? (
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
};
