import React from 'react';
import { Language, STORE_INFO } from '../data/motorxiaData';
import { getTranslations } from '../i18n/translations';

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
      className="w-full max-w-full overflow-x-clip bg-[#0F4C81] border-t-[3px] border-[#F97316] text-white"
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
            <span className="font-brand font-extrabold tracking-[0.04em] text-lg sm:text-xl text-white leading-none">
              STE <span className="text-[#F97316]">BELHAJ</span> SUD
            </span>
          </div>
          <p className="text-xs leading-relaxed text-white/85 max-w-xs">
            {t.footer.desc}
          </p>
        </div>

        {/* Middle: Links */}
        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#F97316] mb-4">
            {t.footer.linksTitle}
          </h3>
          <ul className="space-y-2.5 text-xs">
            <li>
              <button
                type="button"
                onClick={onGoHome}
                className="text-white/85 hover:text-[#F97316] transition-colors cursor-pointer"
              >
                {t.nav.home}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onGoCatalog}
                className="text-white/85 hover:text-[#F97316] transition-colors cursor-pointer"
              >
                {t.nav.products}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenScanner}
                className="text-white/85 hover:text-[#F97316] transition-colors cursor-pointer"
              >
                {t.nav.scanner}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onGoOrder}
                className="text-white/85 hover:text-[#F97316] transition-colors cursor-pointer"
              >
                {t.common.orderProducts}
              </button>
            </li>
          </ul>
        </div>

        {/* Right: Contact & Location */}
        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#F97316] mb-4">
            {t.footer.contactTitle}
          </h3>
          <div className="space-y-2 text-xs">
            <p className="text-white/95">{t.common.address}</p>
            <p className="text-white/75">{t.common.hours}</p>
            <a
              href={`tel:+${STORE_INFO.whatsappNumber}`}
              className="block pt-1 text-[#F97316] hover:text-[#FFF7ED] hover:underline font-tabular font-semibold"
            >
              {STORE_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/80 text-center sm:text-start">
          <p>© STE BELHAJ SUD - {lang === 'ar' ? 'جميع الحقوق محفوظة' : 'Tous droits réservés'}</p>
          <p>{t.footer.location}</p>
        </div>
      </div>
    </footer>
  );
};
