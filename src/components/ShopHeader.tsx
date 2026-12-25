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
    <header className="sticky top-0 z-40 w-full max-w-full h-[64px] xl:h-[72px] bg-[#FFFFF0]/95 backdrop-blur-md border-b border-[#EADFC8]">
      <div className="relative z-10 w-full max-w-[1360px] h-full mx-auto px-4 sm:px-[24px] flex items-center justify-between gap-3 xl:gap-6">
        {/* Zone 1: Company Brand Mark */}
        <button
          type="button"
          onClick={() => closeAndRun(onGoHome)}
          className="inline-flex items-center gap-[8px] sm:gap-[12px] h-[46px] xl:h-[56px] cursor-pointer shrink-0 min-w-0 whitespace-nowrap group"
        >
          <img
            src="/logo-belhadj-sud.png"
            alt="STE BELHAJ SUD"
            className="h-[46px] xl:h-[54px] w-auto object-contain bg-transparent select-none transition-transform duration-200 group-hover:scale-105 shrink-0"
          />
          <span className="font-brand font-extrabold tracking-[0.5px] xl:tracking-[0.8px] text-[13.5px] sm:text-[17px] xl:text-[20px] leading-none text-[#4A3F35]">
            STE <span className="text-[#FF6B00]">BELHAJ</span> SUD
          </span>
        </button>

        {/* Zone 2: Desktop Single-Line Navigation */}
        <nav
          aria-label="Navigation principale"
          className="hidden xl:flex items-center gap-[28px] text-[15px] font-semibold text-[#4A3F35]"
        >
          <button
            type="button"
            onClick={onGoHome}
            className={`relative inline-flex items-center h-[38px] leading-none transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activePage === 'home' ? 'text-[#8A6F4D]' : 'hover:text-[#8A6F4D]'
            }`}
          >
            {t.nav.home}
            {activePage === 'home' && (
              <span className="absolute inset-x-0 bottom-[5px] h-[2px] rounded-full bg-[#8A6F4D]" />
            )}
          </button>

          <button
            type="button"
            onClick={onGoCatalog}
            className={`relative inline-flex items-center h-[38px] leading-none transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activePage === 'catalog' ? 'text-[#8A6F4D]' : 'hover:text-[#8A6F4D]'
            }`}
          >
            {t.nav.products}
            {activePage === 'catalog' && (
              <span className="absolute inset-x-0 bottom-[5px] h-[2px] rounded-full bg-[#8A6F4D]" />
            )}
          </button>

          <button
            type="button"
            onClick={onGoAbout}
            className={`relative inline-flex items-center h-[38px] leading-none transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activePage === 'about' ? 'text-[#8A6F4D]' : 'hover:text-[#8A6F4D]'
            }`}
          >
            {t.nav.about}
            {activePage === 'about' && (
              <span className="absolute inset-x-0 bottom-[5px] h-[2px] rounded-full bg-[#8A6F4D]" />
            )}
          </button>

          <button
            type="button"
            onClick={onGoFaq}
            className={`relative inline-flex items-center h-[38px] leading-none transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activePage === 'faq' ? 'text-[#8A6F4D]' : 'hover:text-[#8A6F4D]'
            }`}
          >
            {t.nav.faq}
            {activePage === 'faq' && (
              <span className="absolute inset-x-0 bottom-[5px] h-[2px] rounded-full bg-[#8A6F4D]" />
            )}
          </button>

          <button
            type="button"
            onClick={onGoContact}
            className={`relative inline-flex items-center h-[38px] leading-none transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activePage === 'contact' ? 'text-[#8A6F4D]' : 'hover:text-[#8A6F4D]'
            }`}
          >
            {t.nav.contact}
            {activePage === 'contact' && (
              <span className="absolute inset-x-0 bottom-[5px] h-[2px] rounded-full bg-[#8A6F4D]" />
            )}
          </button>
        </nav>

        {/* Zone 3: Action Buttons */}
        <div className="flex items-center gap-[10px] shrink-0">
          {/* Scanner */}
          <button
            type="button"
            onClick={onOpenScanner}
            aria-label={t.nav.scanner}
            className="hidden xl:inline-flex items-center justify-center gap-1.5 h-[38px] px-[16px] py-[10px] rounded-full bg-[#FFFDD0] hover:bg-[#F5F5DC] border border-[#EADFC8] text-[#4A3F35] text-[14px] leading-none font-semibold cursor-pointer transition-all duration-200 whitespace-nowrap shrink-0"
          >
            <ScanBarcode className="w-4 h-4 text-[#8A6F4D] shrink-0" />
            <span>{t.nav.scanner}</span>
          </button>

          {/* Panier */}
          <button
            type="button"
            onClick={() => closeAndRun(onGoOrder)}
            aria-label={t.nav.cart}
            className="inline-flex items-center justify-center gap-1.5 h-[38px] px-2.5 sm:px-[16px] py-[10px] rounded-full bg-[#FFFDD0] hover:bg-[#F5F5DC] border border-[#EADFC8] text-[#4A3F35] text-[14px] leading-none font-semibold cursor-pointer transition-all duration-200 whitespace-nowrap shrink-0"
          >
            <ShoppingCart className="w-4 h-4 text-[#8A6F4D] shrink-0" />
            <span className="hidden sm:inline">{t.nav.cart}</span>
            <span className="font-tabular text-[#8A6F4D] font-bold">{cartCount}</span>
          </button>

          {/* Multilingual Selector */}
          <div className="hidden xl:flex items-center shrink-0">
            <LanguageSelector lang={lang} onSelectLang={onSelectLang} variant="desktop" />
          </div>

          {/* WhatsApp */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="inline-flex items-center justify-center gap-1.5 h-[38px] w-[38px] sm:w-auto sm:px-[18px] py-[10px] rounded-full bg-[#4A3F35] hover:bg-[#8A6F4D] text-white text-[14px] leading-none font-bold shadow-[0_4px_14px_rgba(74,63,53,0.18)] transition-all duration-200 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>

          {/* Burger Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.menu}
            aria-expanded={mobileMenuOpen}
            className="xl:hidden inline-flex items-center justify-center h-[38px] w-[38px] rounded-full bg-[#FFFDD0] hover:bg-[#F5F5DC] border border-[#EADFC8] text-[#4A3F35] cursor-pointer shrink-0 transition-colors"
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
          className="xl:hidden relative z-50 w-full bg-[#FFFFF0] border-b border-[#EADFC8] px-6 py-4 space-y-1.5 shadow-[0px_14px_30px_rgba(74,63,53,0.12)]"
        >
          <button
            type="button"
            onClick={() => closeAndRun(onGoHome)}
            className={`w-full text-start px-3.5 py-2.5 rounded-xl text-[15px] font-semibold cursor-pointer transition-colors ${
              activePage === 'home'
                ? 'bg-[#F2D8C9]/60 text-[#4A3F35] border border-[#EADFC8]'
                : 'text-[#4A3F35] hover:bg-[#F5F5DC]'
            }`}
          >
            {t.nav.home}
          </button>

          <button
            type="button"
            onClick={() => closeAndRun(onGoCatalog)}
            className={`w-full text-start px-3.5 py-2.5 rounded-xl text-[15px] font-semibold cursor-pointer transition-colors ${
              activePage === 'catalog'
                ? 'bg-[#F2D8C9]/60 text-[#4A3F35] border border-[#EADFC8]'
                : 'text-[#4A3F35] hover:bg-[#F5F5DC]'
            }`}
          >
            {t.nav.products}
          </button>

          <button
            type="button"
            onClick={() => closeAndRun(onGoAbout)}
            className={`w-full text-start px-3.5 py-2.5 rounded-xl text-[15px] font-semibold cursor-pointer transition-colors ${
              activePage === 'about'
                ? 'bg-[#F2D8C9]/60 text-[#4A3F35] border border-[#EADFC8]'
                : 'text-[#4A3F35] hover:bg-[#F5F5DC]'
            }`}
          >
            {t.nav.about}
          </button>

          <button
            type="button"
            onClick={() => closeAndRun(onGoFaq)}
            className={`w-full text-start px-3.5 py-2.5 rounded-xl text-[15px] font-semibold cursor-pointer transition-colors ${
              activePage === 'faq'
                ? 'bg-[#F2D8C9]/60 text-[#4A3F35] border border-[#EADFC8]'
                : 'text-[#4A3F35] hover:bg-[#F5F5DC]'
            }`}
          >
            {t.nav.faq}
          </button>

          <button
            type="button"
            onClick={() => closeAndRun(onGoContact)}
            className={`w-full text-start px-3.5 py-2.5 rounded-xl text-[15px] font-semibold cursor-pointer transition-colors ${
              activePage === 'contact'
                ? 'bg-[#F2D8C9]/60 text-[#4A3F35] border border-[#EADFC8]'
                : 'text-[#4A3F35] hover:bg-[#F5F5DC]'
            }`}
          >
            {t.nav.contact}
          </button>

          <div className="pt-2.5 mt-2 border-t border-[#EADFC8] space-y-2.5">
            <button
              type="button"
              onClick={() => closeAndRun(onOpenScanner)}
              className="w-full h-[38px] px-[16px] py-[10px] rounded-full bg-[#FFFDD0] hover:bg-[#F5F5DC] border border-[#EADFC8] text-[#4A3F35] text-[14px] leading-none font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ScanBarcode className="w-4 h-4 text-[#8A6F4D] shrink-0" />
              <span>{t.nav.scanner}</span>
            </button>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A6F4D] mb-1.5">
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
