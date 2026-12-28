import React, { useState, useRef, useEffect } from 'react';
import { Clock, Mail, MapPin, Navigation, Phone, MessageCircle } from 'lucide-react';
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

  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="relative bg-[#F4F0E8] text-[#141312] mineral-grain py-20 sm:py-28 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Yard Details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8F6B36] font-medium mb-3">
                {siteContent.contact.eyebrow}
              </p>
              <h2
                id="visit-heading"
                className="font-display-tight text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold uppercase text-[#141312]"
              >
                {siteContent.contact.heading}
              </h2>

              <dl className="mt-8 space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4 pb-5 border-b border-[#141312]/12">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-[4px] bg-[#EAE3D5] text-[#1C7570] shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F6B36]">
                      Yard Address
                    </dt>
                    <dd className="mt-1 text-base font-medium text-[#141312]">
                      {siteContent.contact.address}
                    </dd>
                  </div>
                </div>

                {/* Phones & WhatsApp */}
                <div className="flex items-start gap-4 pb-5 border-b border-[#141312]/12">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-[4px] bg-[#EAE3D5] text-[#1C7570] shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="w-full">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F6B36]">
                      Phone &amp; WhatsApp
                    </dt>
                    <dd className="mt-2 space-y-2.5">
                      {siteContent.contact.phones.map((phone) => (
                        <div
                          key={phone.e164}
                          className="flex flex-wrap items-center justify-between gap-2"
                        >
                          <a
                            href={phone.telHref}
                            className="font-display-tight text-2xl font-bold text-[#141312] hover:text-[#1C7570] transition-colors"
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
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C7570] hover:underline"
                          >
                            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>WhatsApp</span>
                          </a>
                        </div>
                      ))}
                    </dd>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 pb-5 border-b border-[#141312]/12">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-[4px] bg-[#EAE3D5] text-[#1C7570] shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F6B36]">
                      Email
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${siteContent.contact.email}`}
                        className="text-base font-medium text-[#141312] hover:text-[#1C7570] transition-colors break-all"
                      >
                        {siteContent.contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-[4px] bg-[#EAE3D5] text-[#1C7570] shrink-0">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F6B36]">
                      Operating Hours
                    </dt>
                    <dd className="mt-1 text-base font-medium text-[#141312]">
                      {siteContent.contact.hours}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div>
              <a
                href={siteContent.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto rounded-[4px] bg-[#141312] px-6 py-4 text-sm sm:text-base font-bold text-[#F4F0E8] hover:bg-[#2B2825] transition-colors"
              >
                <Navigation className="w-4 h-4 text-[#D9B98A]" aria-hidden="true" />
                <span>Get directions</span>
              </a>
            </div>
          </div>

          {/* Right: Lazy-Loaded Embedded Google Map */}
          <div
            ref={mapContainerRef}
            className="lg:col-span-7 min-h-[360px] sm:min-h-[440px] rounded-[6px] overflow-hidden border border-[#141312]/16 bg-[#EAE3D5] flex flex-col"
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
