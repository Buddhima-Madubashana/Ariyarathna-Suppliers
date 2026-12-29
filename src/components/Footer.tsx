import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B0F17] text-[#F4F6FA] border-t border-[#1F2937] py-14 sm:py-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#1F2937]">
          <div className="md:col-span-5 space-y-3">
            <BrandLogo />
            <p className="text-sm font-semibold text-[#D4B483]">
              {siteContent.company.name}
            </p>
            <p className="text-sm text-[#9CA3AF] leading-relaxed max-w-sm">
              {siteContent.company.cidaGrade} (Reg. No. {siteContent.company.cidaRegNo}) · NWSDB Registered
              <br />
              {siteContent.contact.address}
              <br />
              {siteContent.contact.hours}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-[#D4B483] mb-3">
              Navigation
            </h2>
            <ul className="space-y-2">
              {siteContent.nav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#D1D5DB] hover:text-[#60A5FA] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#visit"
                  className="text-sm text-[#D1D5DB] hover:text-[#60A5FA] transition-colors"
                >
                  Visit Yard
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-[#D4B483] mb-3">
              Direct Contact
            </h2>
            <ul className="space-y-2 text-sm text-[#D1D5DB]">
              {siteContent.contact.phones.map((phone) => (
                <li key={phone.e164}>
                  <a
                    href={phone.telHref}
                    className="hover:text-[#60A5FA] transition-colors tabular-nums"
                  >
                    {phone.display}
                  </a>
                  <span className="text-[#9CA3AF] text-xs ml-2">({phone.label})</span>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href={`mailto:${siteContent.contact.email}`}
                  className="hover:text-[#60A5FA] transition-colors break-all"
                >
                  {siteContent.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={siteContent.company.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#60A5FA] hover:underline font-medium"
                >
                  <span>Facebook Page</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 space-y-2 text-xs text-[#9CA3AF] leading-relaxed">
          <p>{siteContent.footer.illustrativeNotice}</p>
          <p>
            © {new Date().getFullYear()} {siteContent.footer.rightsPrefix}
          </p>
        </div>
      </div>
    </footer>
  );
};
