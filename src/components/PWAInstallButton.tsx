import React, { useState } from 'react';
import { Download, Monitor, Share, Smartphone, X } from 'lucide-react';
import { Language } from '../data/motorxiaData';
import { getTranslations, isRtlLanguage } from '../i18n/translations';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  lang: Language;
  variant?: 'header' | 'menu' | 'footer';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  lang,
  variant = 'footer',
}) => {
  const isAr = isRtlLanguage(lang);
  const t = getTranslations(lang);
  const { isInstallable, isInstalled, isIOS, promptInstall } = usePWAInstall();
  const [guideOpen, setGuideOpen] = useState(false);

  // Hide completely once installed / running in standalone mode
  if (isInstalled) return null;

  const handleClick = async () => {
    if (isInstallable) {
      await promptInstall();
      return;
    }
    setGuideOpen(true);
  };

  const buttonClass =
    variant === 'header'
      ? 'hidden xl:inline-flex items-center justify-center gap-1.5 h-[38px] px-3 2xl:px-4 rounded-full bg-[#F2E6D0]/90 hover:bg-[#C9A86A] border border-[#C9A86A] text-[#4A3F35] hover:text-white text-[13px] leading-none font-bold cursor-pointer transition-all duration-200 whitespace-nowrap shrink-0 shadow-[0_4px_12px_rgba(201,168,106,0.18)]'
      : variant === 'menu'
        ? 'w-full h-[40px] px-4 rounded-full bg-[#F2E6D0]/90 hover:bg-[#C9A86A] border border-[#C9A86A] text-[#4A3F35] hover:text-white text-[14px] leading-none font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 shadow-sm'
        : 'inline-flex items-center justify-center gap-2 h-[42px] px-5 rounded-full bg-[#4A3F35] hover:bg-[#A67C52] text-white text-[13px] leading-none font-bold cursor-pointer transition-all duration-200 shadow-[0_6px_18px_rgba(74,63,53,0.18)] hover:-translate-y-[1px] whitespace-nowrap';

  const iconClass =
    variant === 'footer'
      ? 'w-4 h-4 text-[#C9A86A] shrink-0'
      : 'w-4 h-4 shrink-0';

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label={t.pwa.installBtn}
        title={t.pwa.installBtn}
        className={buttonClass}
      >
        <Download className={iconClass} />
        {variant === 'header' ? (
          <span className="hidden 2xl:inline">{t.pwa.installShort}</span>
        ) : (
          <span>{t.pwa.installBtn}</span>
        )}
      </button>

      {guideOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
          dir={isAr ? 'rtl' : 'ltr'}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A3F35]/50 backdrop-blur-sm"
          onClick={() => setGuideOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] rounded-[22px] bg-[#FFFFFF] border-2 border-[#C9A86A] shadow-[0_24px_64px_rgba(74,63,53,0.28)] p-6 text-[#4A3F35] space-y-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/pwa-192x192.png"
                  alt="STE BELHAJ SUD"
                  className="w-12 h-12 rounded-xl border border-[#D9D9D9] bg-[#FFFFF0] p-1 object-contain shrink-0"
                />
                <div>
                  <h2
                    id="pwa-guide-title"
                    className={`font-display text-lg font-black text-[#4A3F35] leading-tight ${isAr ? 'font-ar' : ''}`}
                  >
                    {t.pwa.guideTitle}
                  </h2>
                  <p className={`text-xs text-[#8A7A6B] mt-0.5 ${isAr ? 'font-ar' : ''}`}>
                    {t.pwa.guideSub}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                aria-label={t.common.close}
                className="w-8 h-8 rounded-full bg-[#E8DCC8] hover:bg-[#C9A86A] text-[#4A3F35] hover:text-white inline-flex items-center justify-center cursor-pointer transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="rounded-2xl bg-[#FFFFF0] border border-[#D9D9D9] p-4 space-y-3 text-xs sm:text-[13px] text-[#4A3F35]">
                <div className="flex items-center gap-2 font-extrabold text-[#A67C52]">
                  <Share className="w-4 h-4 shrink-0" />
                  <span>{t.pwa.iosTitle}</span>
                </div>
                <ol className={`space-y-2 leading-relaxed ${isAr ? 'font-ar' : ''}`}>
                  <li>1. {t.pwa.iosStep1}</li>
                  <li>2. {t.pwa.iosStep2}</li>
                  <li>3. {t.pwa.iosStep3}</li>
                </ol>
              </div>
            ) : (
              <div className="space-y-3 text-xs sm:text-[13px] text-[#4A3F35]">
                <div className="rounded-2xl bg-[#FFFFF0] border border-[#D9D9D9] p-4 space-y-2">
                  <div className="flex items-center gap-2 font-extrabold text-[#A67C52]">
                    <Smartphone className="w-4 h-4 shrink-0" />
                    <span>{t.pwa.androidTitle}</span>
                  </div>
                  <p className={`text-[#4A3F35]/90 leading-relaxed ${isAr ? 'font-ar' : ''}`}>
                    {t.pwa.androidStep}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#FFFFF0] border border-[#D9D9D9] p-4 space-y-2">
                  <div className="flex items-center gap-2 font-extrabold text-[#A67C52]">
                    <Monitor className="w-4 h-4 shrink-0" />
                    <span>{t.pwa.desktopTitle}</span>
                  </div>
                  <p className={`text-[#4A3F35]/90 leading-relaxed ${isAr ? 'font-ar' : ''}`}>
                    {t.pwa.desktopStep}
                  </p>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setGuideOpen(false)}
              className="w-full h-[44px] rounded-full bg-[#4A3F35] hover:bg-[#A67C52] text-white text-sm font-bold cursor-pointer transition-colors"
            >
              {t.common.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
