import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Phone, ArrowRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('animation-timeline', 'scroll()');
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let raf = 0;
    const updateProgress = () => {
      raf = 0;
      const bar = progressRef.current;
      if (!bar) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      bar.style.setProperty('--scroll-progress', pct.toFixed(4));
    };

    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      if (!supportsScrollTimeline && !reduced && !raf) {
        raf = requestAnimationFrame(updateProgress);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#0B0F17]/95 backdrop-blur-md border-b border-[#1F2937]'
          : 'bg-gradient-to-b from-[#0B0F17]/85 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-4">
        <a href="#hero" aria-label={siteContent.company.name}>
          <BrandLogo />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {siteContent.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#E5E7EB] hover:text-[#60A5FA] transition-colors py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={siteContent.contact.phones[0].telHref}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D4B483] hover:text-white transition-colors tabular-nums px-2 py-1"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{siteContent.contact.phones[0].display}</span>
          </a>
          <a
            href="#order"
            className="group btn-tactile inline-flex items-center gap-2 rounded-[6px] bg-[#1D4ED8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF]"
          >
            <span>Order / Quote</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="btn-tactile lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-[#2A3444] bg-[#121826] text-[#F4F6FA] cursor-pointer"
        >
          {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Native GPU scroll-driven reading progress bar */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="scroll-progress-bar h-[2px] w-full bg-gradient-to-r from-[#1D4ED8] via-[#60A5FA] to-[#D4B483] pointer-events-none"
      />

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="drawer-enter lg:hidden bg-[#0B0F17] border-b border-[#1F2937] px-4 sm:px-6 pb-6 pt-2"
        >
          <ul className="divide-y divide-[#1F2937]">
            {siteContent.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3.5 text-base font-medium text-[#F4F6FA] hover:text-[#60A5FA] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-4 flex flex-col gap-3">
            <a
              href="#order"
              onClick={() => setMenuOpen(false)}
              className="btn-tactile inline-flex items-center justify-center gap-2 rounded-[6px] bg-[#1D4ED8] px-5 py-3.5 text-sm font-bold text-white"
            >
              <span>Place an Order / Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={siteContent.contact.phones[0].telHref}
              className="inline-flex items-center justify-center gap-2 rounded-[6px] border border-[#2A3444] py-3 text-sm font-semibold text-[#D4B483] tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {siteContent.contact.phones[0].display}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
