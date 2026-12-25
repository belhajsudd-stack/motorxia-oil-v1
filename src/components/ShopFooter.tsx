import React from 'react';
import { Language, STORE_INFO } from '../data/motorxiaData';
import { getTranslations } from '../i18n/translations';
import { PWAInstallButton } from './PWAInstallButton';

interface ShopFooterProps {
  lang: Language;
  onGoHome: () => void;
  onGoCatalog: () => void;
  onOpenScanner: () => void;
  onGoOrder: () => void;
}

export const ShopFooter: React.FC<ShopFooterProps> = ({
  lang,
  onGoHome,
  onGoCatalog,
  onOpenScanner,
  onGoOrder,
}) => {
  const t = getTranslations(lang);

  return (
    <footer
      id="contact"
      className="w-full max-w-full overflow-x-clip bg-[#E8DCC8] border-t border-[#C9A86A]/55 text-[#4A3F35]"
    >
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-14 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
        {/* Left: Logo + Description */}
        <div>
          <div className="flex items-center gap-3.5 mb-4">
            <img
              src="/logo-belhadj-sud.png"
              alt="STE BELHAJ SUD"
              className="h-16 w-auto object-contain bg-transparent select-none shrink-0"
            />
            <span className="font-brand font-extrabold tracking-[0.04em] text-lg sm:text-xl text-[#4A3F35] leading-none">
              STE <span className="text-[#FF6B00]">BELHAJ</span> SUD
            </span>
          </div>
          <p className="text-xs leading-relaxed text-[#4A3F35]/90 max-w-xs">
            {t.footer.desc}
          </p>
        </div>

        {/* Middle: Links */}
        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#A67C52] mb-4">
            {t.footer.linksTitle}
          </h3>
          <ul className="space-y-2.5 text-xs">
            <li>
              <button
                type="button"
                onClick={onGoHome}
                className="text-[#4A3F35] hover:text-[#A67C52] font-medium transition-colors cursor-pointer"
              >
                {t.nav.home}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onGoCatalog}
                className="text-[#4A3F35] hover:text-[#A67C52] font-medium transition-colors cursor-pointer"
              >
                {t.nav.products}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenScanner}
                className="text-[#4A3F35] hover:text-[#A67C52] font-medium transition-colors cursor-pointer"
              >
                {t.nav.scanner}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onGoOrder}
                className="text-[#4A3F35] hover:text-[#A67C52] font-medium transition-colors cursor-pointer"
              >
                {t.common.orderProducts}
              </button>
            </li>
          </ul>
        </div>

        {/* Right: Contact & Location */}
        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#A67C52] mb-4">
            {t.footer.contactTitle}
          </h3>
          <div className="space-y-2 text-xs">
            <p className="text-[#4A3F35] font-medium">{t.common.address}</p>
            <p className="text-[#4A3F35]/80">{t.common.hours}</p>
            <a
              href={`tel:+${STORE_INFO.whatsappNumber}`}
              dir="ltr"
              className="inline-block pt-1 text-[#A67C52] hover:text-[#4A3F35] hover:underline font-tabular font-bold"
            >
              {STORE_INFO.phoneDisplay}
            </a>
            <div className="pt-3">
              <PWAInstallButton lang={lang} variant="footer" />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#C9A86A]/40">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#4A3F35]/85 font-medium text-center sm:text-start">
          <p>© STE BELHAJ SUD — {t.footer.rights}</p>
          <p>{t.footer.location}</p>
        </div>
      </div>
    </footer>
  );
};
