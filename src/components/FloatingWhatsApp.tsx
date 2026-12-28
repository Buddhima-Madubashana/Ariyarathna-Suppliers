import React from 'react';
import { MessageCircle } from 'lucide-react';
import { siteContent } from '../data/siteContent';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={siteContent.company.whatsappPrimaryUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ariyarathna Suppliers on WhatsApp (076 096 2574)"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-6 z-50 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#2FA7A0] text-[#141312] w-12 h-12 sm:w-auto sm:h-auto sm:pl-4 sm:pr-5 sm:py-3 shadow-xl shadow-black/45 border border-[#141312]/20 hover:bg-[#38b8b0] transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline font-sans text-sm font-bold tracking-wide">
        WhatsApp
      </span>
    </a>
  );
};
