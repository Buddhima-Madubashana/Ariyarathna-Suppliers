import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';

export const SiteHeader: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    mediaQuery.addEventListener('change', handleMediaChange);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      mediaQuery.removeEventListener('change', handleMediaChange);
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);
  const utilitySegments = siteContent.company.utilityBarText.split(' • ');
  const utilityLead = utilitySegments.slice(0, -1).join(' • ');
  const utilityHours = utilitySegments[utilitySegments.length - 1] ?? '';

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-[#EFECE6] border-b border-[#DCD7CD] text-[#57534E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] sm:text-xs tracking-[0.01em] text-[#57534E] leading-snug">
            {utilityLead && (
              <>
                <span className="whitespace-nowrap">{utilityLead}</span>
                <span aria-hidden="true" className="hidden sm:inline text-[#57534E]/70">
                  &bull;
                </span>
              </>
            )}
            <span className="whitespace-nowrap">{utilityHours}</span>
          </p>
          <a
            href={siteContent.company.primaryPhoneTel}
            className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs text-[#1A1918] hover:text-[#1E3F32] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#57534E]" aria-hidden="true" />
            <span>{siteContent.company.primaryPhone}</span>
          </a>
        </div>
      </div>

      {/* Sticky Main Navbar */}
      <header className="sticky top-0 z-40 bg-[#F8F7F4]/95 backdrop-blur-[2px] border-b border-[#DCD7CD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
          <a
            href="#top"
            aria-label={`${siteContent.company.name} — Back to top`}
            className="inline-flex items-center min-h-[44px] rounded-[6px] shrink-0"
          >
            <BrandLogo />
          </a>

          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <nav aria-label="Primary" className="flex items-center gap-1 lg:gap-2">
              {siteContent.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative inline-flex items-center min-h-[44px] px-3 text-sm font-medium text-[#1A1918] hover:text-[#1E3F32] transition-colors after:content-[''] after:absolute after:inset-x-3 after:bottom-2.5 after:h-[1.5px] after:bg-[#1E3F32] after:scale-x-0 after:origin-left after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:after:scale-x-100"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <a
              href={siteContent.company.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-[6px] bg-[#1E3F32] hover:bg-[#163026] text-[#F8F7F4] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <span>WhatsApp Quote</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <button
            ref={toggleButtonRef}
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[6px] border border-[#DCD7CD] bg-[#EFECE6] text-[#1A1918] hover:border-[#1A1918] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-menu"
            className="md:hidden bg-[#F8F7F4] border-t border-[#DCD7CD]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
              <nav aria-label="Mobile" className="flex flex-col">
                {siteContent.navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeMobileMenu}
                    className="flex items-center justify-between min-h-[48px] py-3 border-b border-[#DCD7CD] text-base font-medium text-[#1A1918] hover:text-[#1E3F32] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#57534E]" aria-hidden="true" />
                  </a>
                ))}
              </nav>

              <div className="mt-4 grid grid-cols-1 gap-2.5">
                <a
                  href={siteContent.company.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobileMenu}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-3 rounded-[6px] bg-[#1E3F32] hover:bg-[#163026] text-[#F8F7F4] text-sm font-medium transition-colors"
                >
                  <span>WhatsApp Quote</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={siteContent.company.primaryPhoneTel}
                  onClick={closeMobileMenu}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-3 rounded-[6px] border border-[#DCD7CD] bg-[#EFECE6] hover:border-[#1A1918] text-[#1A1918] font-mono text-sm font-medium transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#57534E] shrink-0" aria-hidden="true" />
                  <span>Call {siteContent.company.primaryPhone}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
