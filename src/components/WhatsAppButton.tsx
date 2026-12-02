import { MessageCircle } from 'lucide-react';
import { SITE_BRAND } from '../data/vistaData';

export function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${SITE_BRAND.whatsappNumber}?text=${encodeURIComponent(
    SITE_BRAND.whatsappPrefill
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter VISTA DIGITAL sur WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#25D366] text-[#082412] shadow-[0_8px_28px_rgba(37,211,102,0.35)] transition-transform duration-150 hover:scale-105 active:scale-95 sm:h-13 sm:w-auto sm:gap-2.5 sm:px-4"
    >
      <MessageCircle className="h-5 w-5 shrink-0 fill-current" aria-hidden="true" />
      <span className="hidden text-sm font-bold sm:inline whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
