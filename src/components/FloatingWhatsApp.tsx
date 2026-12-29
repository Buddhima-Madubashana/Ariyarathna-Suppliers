import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { siteContent } from '../data/siteContent';

export const FloatingWhatsApp: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const heroIntersecting = entries.some((entry) => entry.isIntersecting);
        setVisible(!heroIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <a
      href={siteContent.company.whatsappPrimaryUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order or chat with Ariyarathna Suppliers & Constructions on WhatsApp (076 096 2574)"
      className="float-enter btn-tactile fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center gap-2 rounded-full bg-[#1D4ED8] text-white w-12 h-12 sm:w-auto sm:h-auto sm:pl-4 sm:pr-5 sm:py-3 shadow-lg shadow-black/40 border border-white/15 hover:bg-[#1E40AF]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold">WhatsApp Order</span>
    </a>
  );
};
