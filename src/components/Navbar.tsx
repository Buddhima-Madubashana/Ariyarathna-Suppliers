import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#141312]/94 backdrop-blur-md border-b border-[#2E2B27]'
          : 'bg-gradient-to-b from-[#141312]/80 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-4">
        <a
          href="#hero"
          aria-label={siteContent.company.name}
          className="focus-visible:outline-[#2FA7A0]"
        >
          <BrandLogo />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
          {siteContent.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#F4F0E8]/78 hover:text-[#D9B98A] transition-colors py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={siteContent.company.whatsappPrimaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[4px] bg-[#2FA7A0] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#141312] hover:bg-[#38b8b0] transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp Quote</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-[#2E2B27] bg-[#1E1C1A] text-[#F4F0E8] hover:border-[#D9B98A]/60 transition-colors"
        >
          {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#141312] border-b border-[#2E2B27] px-4 sm:px-6 pb-6 pt-2"
        >
          <ul className="divide-y divide-[#2E2B27]">
            {siteContent.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3.5 font-display-tight text-2xl uppercase tracking-wide text-[#F4F0E8] hover:text-[#D9B98A] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-4 flex flex-col gap-3">
            <a
              href={siteContent.company.whatsappPrimaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#2FA7A0] px-5 py-3.5 text-sm font-bold text-[#141312]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{siteContent.hero.primaryCta}</span>
            </a>
            <a
              href={siteContent.contact.phones[0].telHref}
              className="text-center font-mono text-xs text-[#D9B98A] py-1"
            >
              Call {siteContent.contact.phones[0].display} · {siteContent.contact.phones[1].display}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
