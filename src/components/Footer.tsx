import React from 'react';
import { siteContent } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#141312] text-[#F4F0E8] border-t border-[#2E2B27] pt-20 pb-24 sm:pb-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#2E2B27]">
          {/* Brand & Address */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo />
            <p className="text-sm font-medium text-[#D9B98A]">
              {siteContent.company.name}
            </p>
            <p className="text-sm text-[#8C8A85] leading-relaxed max-w-sm">
              {siteContent.contact.address}
              <br />
              {siteContent.contact.hours}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#D9B98A] mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5">
              {siteContent.nav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#F4F0E8]/80 hover:text-[#2FA7A0] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contacts */}
          <div className="md:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#D9B98A] mb-4">
              Direct Contact
            </h2>
            <ul className="space-y-2.5 text-sm text-[#F4F0E8]/85">
              {siteContent.contact.phones.map((phone) => (
                <li key={phone.e164}>
                  <a href={phone.telHref} className="hover:text-[#2FA7A0] transition-colors">
                    {phone.display} ({phone.e164})
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${siteContent.contact.email}`}
                  className="hover:text-[#2FA7A0] transition-colors break-all"
                >
                  {siteContent.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Illustrative Notice */}
        <div className="pt-8 flex flex-col gap-3 text-xs text-[#8C8A85] leading-relaxed">
          <p className="border-l-2 border-[#D9B98A]/60 pl-3 text-[#F4F0E8]/70">
            {siteContent.footer.illustrativeNotice}
          </p>
          <p>
            © {new Date().getFullYear()} {siteContent.footer.rightsPrefix}
          </p>
        </div>
      </div>
    </footer>
  );
};
