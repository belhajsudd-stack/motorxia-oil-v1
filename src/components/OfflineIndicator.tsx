import React from 'react';
import { WifiOff } from 'lucide-react';
import { Language } from '../data/motorxiaData';
import { getTranslations, isRtlLanguage } from '../i18n/translations';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface OfflineIndicatorProps {
  lang: Language;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({ lang }) => {
  const { isOnline } = usePWAInstall();
  const isAr = isRtlLanguage(lang);
  const t = getTranslations(lang);

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      dir={isAr ? 'rtl' : 'ltr'}
      className="fixed bottom-5 start-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#4A3F35] text-[#FFFFF0] border border-[#C9A86A] text-xs font-bold shadow-[0_10px_28px_rgba(74,63,53,0.32)]"
    >
      <WifiOff className="w-4 h-4 text-[#C9A86A] shrink-0" />
      <span className={isAr ? 'font-ar' : ''}>{t.pwa.offline}</span>
    </div>
  );
};
