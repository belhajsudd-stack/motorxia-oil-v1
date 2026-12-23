import React, { useState } from 'react';
import { Menu, MessageCircle, ScanBarcode, ShoppingCart, X } from 'lucide-react';
import { Language, STORE_INFO, buildWhatsAppUrl } from '../data/motorxiaData';
import { getTranslations, isRtlLanguage } from '../i18n/translations';
import { LanguageSelector } from './LanguageSelector';

interface ShopHeaderProps {
  lang: Language;
  activePage: 'home' | 'catalog' | 'about' | 'faq' | 'contact' | 'product' | 'order';
  cartCount: number;
  onSelectLang: (lang: Language) => void;
  onGoHome: () => void;
  onGoCatalog: () => void;
  onOpenScanner: () => void;
  onGoAbout: () => void;
  onGoFaq: () => void;
  onGoContact: () => void;
  onGoOrder: () => void;
}

export const ShopHeader: React.FC<ShopHeaderProps> = ({
  lang,
  activePage,
  cartCount,
  onSelectLang,
  onGoHome,
  onGoCatalog,
  onOpenScanner,
  onGoAbout,
  onGoFaq,
  onGoContact,
  onGoOrder,
}) => {
  const isAr = isRtlLanguage(lang);
  const t = getTranslations(lang);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const waUrl = buildWhatsAppUrl(
    `Salam ${STORE_INFO.brand}, je souhaite des informations sur vos huiles moteur.`
  );

  const closeAndRun = (fn: () => void) => {
    setMobileMenuOpen(false);
    fn();
  };

  return (
    <header className="sticky top-0 z-40 w-full max-w-full h-[64px] xl:h-[72px] backdrop-blur-[8px] shadow-[0px_4px_20px_rgba(0,0,0,0.08)] bg-[linear-gradient(180deg,rgba(10,26,58,0.92)_0%,rgba(30,58,110,0.88)_35%,rgba(42,90,168,0.78)_70%,rgba(42,90,168,0.52)_100%)] xl:bg-[linear-gradient(180deg,#0A1A3A_0%,#1E3A6E_35%,#2A5AA8_70%,rgba(42,90,168,0.78)_100%)]">
      {/* Seamless masked blur & gradient tail fading #2A5AA8 smoothly to 0% transparent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-full h-[32px] xl:h-[40px] backdrop-blur-[6px] [mask-image:linear-gradient(180deg,black_0%,transparent_100%)] bg-[linear-gradient(180deg,rgba(42,90,168,0.52)_0%,rgba(42,90,168,0.22)_45%,rgba(42,90,168,0)_100%)] xl:bg-[linear-gradient(180deg,rgba(42,90,168,0.78)_0%,rgba(42,90,168,0.34)_42%,rgba(42,90,168,0.08)_76%,rgba(42,90,168,0)_100%)]"
      />
      <div className="relative z-10 w-full max-w-[1360px] h-full mx-auto px-4 sm:px-[24px] flex items-center justify-between gap-3 xl:gap-6">
        {/* Zone 1: Prominent Royal Brand Mark */}
        <button
          type="button"
          onClick={() => closeAndRun(onGoHome)}
          className="inline-flex items-center gap-[10px] sm:gap-[12px] h-[48px] xl:h-[58px] cursor-pointer shrink-0 min-w-0 whitespace-nowrap group"
        >
          <img
            src="/assets/motorxia/logo-nobg.png"
            alt="MOTORXIA OIL"
            referrerPolicy="no-referrer"
            className="h-[48px] xl:h-[58px] w-auto object-contain select-none transition-transform duration-200 group-hover:scale-105 shrink-0 drop-shadow-[0_2px_8px_rgba(255,193,7,0.28)]"
          />
          <span className="font-brand font-extrabold tracking-[0.8px] xl:tracking-[1px] text-[14.5px] sm:text-[17.5px] xl:text-[21.3px] leading-none bg-[linear-gradient(135deg,#FFB300_0%,#FFC107_48%,#FFD54F_100%)] bg-clip-text text-transparent">
            MOTORXIA OIL
          </span>
        </button>

        {/* Zone 2: Desktop Single-Line Navigation */}
        <nav
          aria-label="Navigation principale"
          className="hidden xl:flex items-center gap-[28px] text-[15px] font-medium text-white drop-shadow-[0_1px_2px_rgba(23,46,87,0.3)]"
        >
          <button
            type="button"
            onClick={onGoHome}
            className={`relative inline-flex items-center h-[38px] leading-none transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activePage === 'home' ? 'text-[#FFC107]' : 'hover:text-white'
            }`}
          >
            {t.nav.home}
            {activePage === 'home' && (
              <span className="absolute inset-x-0 bottom-[5px] h-[2px] rounded-full bg-[#FFC107]" />
            )}
          </button>

          <button
            type="button"
            onClick={onGoCatalog}
            className={`relative inline-flex items-center h-[38px] leading-none transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activePage === 'catalog' ? 'text-[#FFC107]' : 'hover:text-white'
            }`}
          >
            {t.nav.products}
            {activePage === 'catalog' && (
              <span className="absolute inset-x-0 bottom-[5px] h-[2px] rounded-full bg-[#FFC107]" />
            )}
          </button>

          <button
            type="button"
            onClick={onGoAbout}
            className={`relative inline-flex items-center h-[38px] leading-none transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activePage === 'about' ? 'text-[#FFC107]' : 'hover:text-white'
            }`}
          >
            {t.nav.about}
            {activePage === 'about' && (
              <span className="absolute inset-x-0 bottom-[5px] h-[2px] rounded-full bg-[#FFC107]" />
            )}
          </button>

          <button
            type="button"
            onClick={onGoFaq}
            className={`relative inline-flex items-center h-[38px] leading-none transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activePage === 'faq' ? 'text-[#FFC107]' : 'hover:text-white'
            }`}
          >
            {t.nav.faq}
            {activePage === 'faq' && (
              <span className="absolute inset-x-0 bottom-[5px] h-[2px] rounded-full bg-[#FFC107]" />
            )}
          </button>

          <button
            type="button"
            onClick={onGoContact}
            className={`relative inline-flex items-center h-[38px] leading-none transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activePage === 'contact' ? 'text-[#FFC107]' : 'hover:text-white'
            }`}
          >
            {t.nav.contact}
            {activePage === 'contact' && (
              <span className="absolute inset-x-0 bottom-[5px] h-[2px] rounded-full bg-[#FFC107]" />
            )}
          </button>
        </nav>

        {/* Zone 3: Action Buttons (38px height, 10px 16px padding, 14px font, 10px gap) */}
        <div className="flex items-center gap-[10px] shrink-0">
          {/* Scanner (desktop bar; inside burger menu on smaller screens) */}
          <button
            type="button"
            onClick={onOpenScanner}
            aria-label={t.nav.scanner}
            className="hidden xl:inline-flex items-center justify-center gap-1.5 h-[38px] px-[16px] py-[10px] rounded-xl bg-white/10 hover:bg-white/20 border border-[#FFC107]/45 text-white text-[14px] leading-none font-medium cursor-pointer transition-all duration-200 whitespace-nowrap shrink-0"
          >
            <ScanBarcode className="w-4 h-4 text-[#FFC107] shrink-0" />
            <span>{t.nav.scanner}</span>
          </button>

          {/* Panier (always visible) */}
          <button
            type="button"
            onClick={() => closeAndRun(onGoOrder)}
            aria-label={t.nav.cart}
            className="inline-flex items-center justify-center gap-1.5 h-[38px] px-2.5 sm:px-[16px] py-[10px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[14px] leading-none font-medium cursor-pointer transition-all duration-200 whitespace-nowrap shrink-0"
          >
            <ShoppingCart className="w-4 h-4 text-[#FFC107] shrink-0" />
            <span className="hidden sm:inline">{t.nav.cart}</span>
            <span className="font-tabular text-[#FFC107] font-bold">{cartCount}</span>
          </button>

          {/* Multilingual Selector with flags (desktop bar; inside burger menu on smaller screens) */}
          <div className="hidden xl:flex items-center shrink-0">
            <LanguageSelector lang={lang} onSelectLang={onSelectLang} variant="desktop" />
          </div>

          {/* WhatsApp (always visible: compact icon on mobile, full button on sm+) */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="inline-flex items-center justify-center gap-1.5 h-[38px] w-[38px] sm:w-auto sm:px-[16px] py-[10px] rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white text-[14px] leading-none font-semibold shadow-[0_4px_14px_rgba(37,211,102,0.3)] transition-all duration-200 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>

          {/* Burger Menu Button (mobile / tablet only) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.menu}
            aria-expanded={mobileMenuOpen}
            className="xl:hidden inline-flex items-center justify-center h-[38px] w-[38px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white cursor-pointer shrink-0 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-[18px] h-[18px]" /> : <Menu className="w-[18px] h-[18px]" />}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile / Tablet Menu Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Menu mobile"
          dir={isAr ? 'rtl' : 'ltr'}
          className="xl:hidden relative z-50 w-full backdrop-blur-[10px] bg-[linear-gradient(180deg,rgba(42,90,168,0.94)_0%,rgba(30,58,110,0.96)_45%,#0A1A3A_100%)] px-6 py-4 space-y-1.5 shadow-[0px_14px_30px_rgba(10,26,58,0.28)]"
        >
          <button
            type="button"
            onClick={() => closeAndRun(onGoHome)}
            className={`w-full text-start px-3.5 py-2.5 rounded-xl text-[15px] font-medium cursor-pointer transition-colors ${
              activePage === 'home'
                ? 'bg-[#FFC107]/15 text-[#FFC107] border border-[#FFC107]/45'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {t.nav.home}
          </button>

          <button
            type="button"
            onClick={() => closeAndRun(onGoCatalog)}
            className={`w-full text-start px-3.5 py-2.5 rounded-xl text-[15px] font-medium cursor-pointer transition-colors ${
              activePage === 'catalog'
                ? 'bg-[#FFC107]/15 text-[#FFC107] border border-[#FFC107]/45'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {t.nav.products}
          </button>

          <button
            type="button"
            onClick={() => closeAndRun(onGoAbout)}
            className={`w-full text-start px-3.5 py-2.5 rounded-xl text-[15px] font-medium cursor-pointer transition-colors ${
              activePage === 'about'
                ? 'bg-[#FFC107]/15 text-[#FFC107] border border-[#FFC107]/45'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {t.nav.about}
          </button>

          <button
            type="button"
            onClick={() => closeAndRun(onGoFaq)}
            className={`w-full text-start px-3.5 py-2.5 rounded-xl text-[15px] font-medium cursor-pointer transition-colors ${
              activePage === 'faq'
                ? 'bg-[#FFC107]/15 text-[#FFC107] border border-[#FFC107]/45'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {t.nav.faq}
          </button>

          <button
            type="button"
            onClick={() => closeAndRun(onGoContact)}
            className={`w-full text-start px-3.5 py-2.5 rounded-xl text-[15px] font-medium cursor-pointer transition-colors ${
              activePage === 'contact'
                ? 'bg-[#FFC107]/15 text-[#FFC107] border border-[#FFC107]/45'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {t.nav.contact}
          </button>

          <div className="pt-2.5 mt-2 border-t border-white/15 space-y-2.5">
            <button
              type="button"
              onClick={() => closeAndRun(onOpenScanner)}
              className="w-full h-[38px] px-[16px] py-[10px] rounded-xl bg-white/10 hover:bg-white/20 border border-[#FFC107]/45 text-white text-[14px] leading-none font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ScanBarcode className="w-4 h-4 text-[#FFC107] shrink-0" />
              <span>{t.nav.scanner}</span>
            </button>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-white/75 mb-1.5">
                {t.nav.language}
              </p>
              <LanguageSelector
                lang={lang}
                onSelectLang={(next) => {
                  onSelectLang(next);
                  setMobileMenuOpen(false);
                }}
                variant="menu"
              />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
