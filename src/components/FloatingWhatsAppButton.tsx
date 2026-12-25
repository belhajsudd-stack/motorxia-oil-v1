import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Language, STORE_INFO, buildWhatsAppUrl } from '../data/motorxiaData';
import { getTranslations } from '../i18n/translations';

export const TEMP_CONTACT = {
  whatsappDisplay: STORE_INFO.phoneDisplay,
  whatsappLocal: '0661807680',
  whatsappIntl: STORE_INFO.whatsappNumber,
  phoneHref: `tel:+${STORE_INFO.whatsappNumber}`,
} as const;

export function buildTempWhatsAppUrl(message?: string): string {
  if (!message) return `https://wa.me/${STORE_INFO.whatsappNumber}`;
  return buildWhatsAppUrl(message);
}

interface FloatingWhatsAppButtonProps {
  lang: Language;
}

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({ lang }) => {
  const t = getTranslations(lang);
  const waUrl = buildTempWhatsAppUrl(
    'Salam STE BELHAJ SUD, je souhaite des informations sur vos produits.'
  );

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t.contact.whatsappBtn} (${TEMP_CONTACT.whatsappDisplay})`}
      title={`${t.contact.whatsappBtn} — ${TEMP_CONTACT.whatsappDisplay}`}
      className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE57] text-white shadow-[0_10px_28px_rgba(37,211,102,0.38)] ring-2 ring-[#FFFFF0] hover:ring-[#25D366]/60 inline-flex items-center justify-center transition-all duration-200 hover:scale-105"
    >
      <MessageCircle className="w-7 h-7 text-white" />
    </a>
  );
};
