import React from 'react';
import { siteContent } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';

export const SiteFooter: React.FC = () => {
  const { company, navLinks } = siteContent;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#DCD7CD] bg-[#EFECE6] text-[#1A1918]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Company Identity & Credentials */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-block">
              <BrandLogo />
            </a>
            <p className="mt-4 text-sm font-semibold text-[#1A1918]">
              {company.name}
            </p>
            <p className="mt-1.5 text-sm text-[#57534E] leading-[1.6]">
              Est. {company.established} • NWSDB Registered Supplier • CIDA
              Registered Contractor
            </p>
            <p className="mt-2 font-mono text-xs text-[#57534E]">
              {company.cidaMeta}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#57534E]">
              Navigation
            </p>
            <nav aria-label="Footer" className="mt-4">
              <ul className="space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-[#1A1918] hover:text-[#1E3F32] hover:underline transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Yard Contact & Address */}
          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#57534E]">
              Nawagamuwa Yard
            </p>
            <address className="not-italic mt-4 space-y-2.5 text-sm text-[#57534E] leading-[1.6]">
              <p className="text-[#1A1918]">{company.address}</p>
              <div className="font-mono text-xs text-[#1A1918] space-y-1 pt-1">
                <p>
                  <a
                    href={company.primaryPhoneTel}
                    className="hover:text-[#1E3F32] hover:underline"
                  >
                    {company.primaryPhone}
                  </a>
                  {' · '}
                  <a
                    href={company.secondaryPhoneTel}
                    className="hover:text-[#1E3F32] hover:underline"
                  >
                    {company.secondaryPhone}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${company.email}`}
                    className="hover:text-[#1E3F32] hover:underline break-all"
                  >
                    {company.email}
                  </a>
                </p>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#DCD7CD] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#57534E]">
          <p>
            &copy; {currentYear} {company.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.06em]">
            {company.hours}
          </p>
        </div>
      </div>
    </footer>
  );
};
