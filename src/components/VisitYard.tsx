import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { siteContent } from '../data/siteContent';

export const VisitYard: React.FC = () => {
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

  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="bg-[#F7F8FA] text-[#0F172A] py-20 sm:py-24 lg:py-28 border-t border-[#DCE2EC]"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="section-eyebrow text-[#1D4ED8] mb-3">
                {siteContent.contact.eyebrow}
              </p>
              <h2 id="visit-heading" className="section-heading text-[#0F172A]">
                {siteContent.contact.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                {siteContent.contact.subtitle}
              </p>

              <dl className="mt-8 border-y border-[#DCE2EC] divide-y divide-[#DCE2EC]">
                <div className="py-4">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#7A5621]">
                    Yard Address
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-[#0F172A] leading-snug">
                    {siteContent.contact.address}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#7A5621]">
                    Phone &amp; WhatsApp
                  </dt>
                  <dd className="mt-2 space-y-2.5">
                    {siteContent.contact.phones.map((phone) => (
                      <div
                        key={phone.e164}
                        className="flex items-center justify-between gap-3"
                      >
                        <div>
                          <a
                            href={phone.telHref}
                            className="text-base sm:text-lg font-bold text-[#0F172A] tabular-nums hover:text-[#1D4ED8] transition-colors"
                          >
                            {phone.display}
                          </a>
                          <span className="block text-xs text-[#64748B]">{phone.label}</span>
                        </div>
                        {'waHref' in phone && phone.waHref && (
                          <a
                            href={phone.waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#1D4ED8] hover:underline shrink-0"
                          >
                            <span>WhatsApp</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    ))}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#7A5621]">
                    Email &amp; Social
                  </dt>
                  <dd className="mt-1.5 space-y-1.5">
                    <a
                      href={`mailto:${siteContent.contact.email}`}
                      className="block text-base font-semibold text-[#0F172A] hover:text-[#1D4ED8] transition-colors break-all"
                    >
                      {siteContent.contact.email}
                    </a>
                    <a
                      href={siteContent.company.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#1D4ED8] hover:underline"
                    >
                      <span>Facebook ({siteContent.company.facebookFollowers})</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#7A5621]">
                    Opening Hours
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-[#0F172A]">
                    {siteContent.contact.hours}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={primaryPhone.waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center justify-center gap-2 rounded-[6px] bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1E40AF]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Order via WhatsApp</span>
              </a>

              <a
                href={siteContent.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group btn-tactile inline-flex items-center gap-1.5 rounded-[6px] border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#0F172A]"
              >
                <span>Get directions</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div
            ref={mapContainerRef}
            className="lg:col-span-7 min-h-[380px] sm:min-h-[480px] rounded-[10px] overflow-hidden border border-[#DCE2EC] bg-[#EEF1F6] flex flex-col"
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#0B0F17] text-white">
              <span className="text-xs font-medium text-[#D4B483] truncate">
                Modarawaththa, Nawagamuwa, Ranala · 10654
              </span>
              <a
                href={siteContent.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#60A5FA] hover:underline shrink-0"
              >
                Open in Maps
              </a>
            </div>

            <div className="relative flex-1 w-full bg-[#E2E8F0]">
              {mapReady ? (
                <iframe
                  title="Map showing Ariyarathna Suppliers & Constructions Pvt Ltd yard in Modarawaththa, Nawagamuwa, Sri Lanka"
                  src={siteContent.contact.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full border-0"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <MapPin className="w-7 h-7 text-[#1D4ED8] mb-3" aria-hidden="true" />
                  <p className="text-sm font-semibold text-[#0F172A]">
                    {siteContent.contact.address}
                  </p>
                  <button
                    type="button"
                    onClick={() => setMapReady(true)}
                    className="btn-tactile mt-4 rounded-[6px] bg-[#0B0F17] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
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
