import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { EditorialReveal } from './EditorialReveal';

interface VisitYardProps {
  reducedMotion?: boolean;
}

export const VisitYard: React.FC<VisitYardProps> = ({ reducedMotion = false }) => {
  const [mapReady, setMapReady] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || mapReady) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMapReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mapReady]);

  const primaryPhone = siteContent.contact.phones[0];
  const secondaryPhone = siteContent.contact.phones[1];

  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="relative bg-[#F4F0E8] text-[#141312] mineral-grain py-28 sm:py-36 lg:py-44"
    >
      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Confident, Plain Closing Call to Action */}
        <div className="max-w-5xl pb-20 sm:pb-28">
          <EditorialReveal reducedMotion={reducedMotion} as="header">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8F6B36] font-medium mb-6 sm:mb-8">
              {siteContent.contact.eyebrow}
            </p>
            <h2 id="visit-heading" className="editorial-statement text-[#141312]">
              Ready to{' '}
              <span className="text-[#1C7570]">Supply</span>{' '}
              Your Site?
            </h2>
          </EditorialReveal>

          <EditorialReveal
            as="p"
            reducedMotion={reducedMotion}
            delayMs={80}
            className="mt-8 sm:mt-12 editorial-lead text-[#3A3834] max-w-[42ch]"
          >
            Message us on WhatsApp or call our Nawagamuwa yard directly for graded sand, aggregates, filter media, and decorative stones delivered across Sri Lanka.
          </EditorialReveal>

          {/* Direct WhatsApp & Phone Actions */}
          <EditorialReveal
            reducedMotion={reducedMotion}
            delayMs={140}
            className="mt-10 sm:mt-12 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4"
          >
            <a
              href={siteContent.company.whatsappPrimaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-[4px] bg-[#141312] px-7 py-4 sm:py-5 text-sm sm:text-base font-bold uppercase tracking-[0.06em] text-[#F4F0E8] hover:bg-[#1C7570] transition-colors"
            >
              <MessageCircle className="w-5 h-5 text-[#2FA7A0] shrink-0" aria-hidden="true" />
              <span>WhatsApp {primaryPhone.display}</span>
            </a>

            <a
              href={primaryPhone.telHref}
              className="inline-flex items-center justify-center gap-2.5 rounded-[4px] border border-[#141312]/28 bg-transparent px-6 py-4 sm:py-5 text-sm sm:text-base font-bold text-[#141312] hover:border-[#141312] hover:bg-[#EAE3D5]/70 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#1C7570] shrink-0" aria-hidden="true" />
              <span>Call {primaryPhone.display}</span>
            </a>

            {secondaryPhone && (
              <a
                href={secondaryPhone.telHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-[4px] border border-[#141312]/22 bg-transparent px-6 py-4 sm:py-5 text-sm sm:text-base font-semibold text-[#3A3834] hover:border-[#141312] hover:text-[#141312] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#8F6B36] shrink-0" aria-hidden="true" />
                <span>Call {secondaryPhone.display}</span>
              </a>
            )}
          </EditorialReveal>
        </div>

        {/* Ruled Yard Details + Lazy-Loaded Map */}
        <div className="border-t border-[#141312]/16 pt-16 sm:pt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left: Clean Ruled Typographic Contact List */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <h3 className="font-display-tight text-3xl sm:text-4xl font-extrabold uppercase text-[#141312] mb-8">
                {siteContent.contact.heading}
              </h3>

              <dl className="border-y border-[#141312]/16 divide-y divide-[#141312]/14">
                {/* Address */}
                <div className="py-5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8F6B36]">
                    Yard Address
                  </dt>
                  <dd className="mt-2 text-base sm:text-lg font-medium text-[#141312] leading-snug">
                    {siteContent.contact.address}
                  </dd>
                </div>

                {/* Phones & WhatsApp */}
                <div className="py-5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8F6B36]">
                    Phone &amp; WhatsApp
                  </dt>
                  <dd className="mt-2.5 space-y-3">
                    {siteContent.contact.phones.map((phone) => (
                      <div
                        key={phone.e164}
                        className="flex flex-wrap items-baseline justify-between gap-2"
                      >
                        <a
                          href={phone.telHref}
                          className="font-display-tight text-2xl sm:text-3xl font-bold text-[#141312] hover:text-[#1C7570] transition-colors"
                        >
                          {phone.display}{' '}
                          <span className="font-mono text-xs font-normal text-[#52504C]">
                            ({phone.e164})
                          </span>
                        </a>
                        <a
                          href={phone.waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#1C7570] hover:underline"
                        >
                          <span>WhatsApp</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    ))}
                  </dd>
                </div>

                {/* Email */}
                <div className="py-5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8F6B36]">
                    Email
                  </dt>
                  <dd className="mt-2">
                    <a
                      href={`mailto:${siteContent.contact.email}`}
                      className="text-base sm:text-lg font-medium text-[#141312] hover:text-[#1C7570] transition-colors break-all"
                    >
                      {siteContent.contact.email}
                    </a>
                  </dd>
                </div>

                {/* Hours */}
                <div className="py-5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8F6B36]">
                    Operating Hours
                  </dt>
                  <dd className="mt-2 text-base sm:text-lg font-medium text-[#141312]">
                    {siteContent.contact.hours}
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <a
                href={siteContent.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#141312] border-b border-[#141312]/40 pb-1.5 hover:text-[#1C7570] hover:border-[#1C7570] transition-colors"
              >
                <span>Get directions to Nawagamuwa yard</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right: Lazy-Loaded Embedded Google Map */}
          <div
            ref={mapContainerRef}
            className="lg:col-span-7 min-h-[360px] sm:min-h-[460px] rounded-[4px] overflow-hidden border border-[#141312]/16 bg-[#EAE3D5] flex flex-col"
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#141312] text-[#F4F0E8]">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#D9B98A] truncate">
                Modarawaththa · Nawagamuwa · 10654
              </span>
              <a
                href={siteContent.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#2FA7A0] hover:underline shrink-0"
              >
                Open in Maps
              </a>
            </div>

            <div className="relative flex-1 w-full bg-[#DFD5C3]">
              {mapReady ? (
                <iframe
                  title="Map showing Ariyarathna Suppliers & Construction yard in Modarawaththa, Nawagamuwa, Sri Lanka"
                  src={siteContent.contact.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full border-0"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <MapPin className="w-8 h-8 text-[#1C7570] mb-3" aria-hidden="true" />
                  <p className="text-sm font-medium text-[#141312]">
                    {siteContent.contact.address}
                  </p>
                  <button
                    type="button"
                    onClick={() => setMapReady(true)}
                    className="mt-4 rounded-[4px] border border-[#141312]/30 bg-[#F4F0E8] px-4 py-2 text-xs font-mono uppercase tracking-[0.1em] text-[#141312] hover:bg-[#141312] hover:text-[#F4F0E8] transition-colors cursor-pointer"
                  >
                    Load interactive map
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
