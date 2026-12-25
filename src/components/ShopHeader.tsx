import React, { useEffect, useState } from 'react';
import { Menu, MessageCircle, ScanBarcode, ShoppingCart, X } from 'lucide-react';
import { Language, buildWhatsAppUrl } from '../data/motorxiaData';
import { getTranslations, isRtlLanguage } from '../i18n/translations';
import { LanguageSelector } from './LanguageSelector';
import { PWAInstallButton } from './PWAInstallButton';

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
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const waUrl = buildWhatsAppUrl(t.extra.whatsappGreeting);

  const closeAndRun = (fn: () => void) => {
    setMobileMenuOpen(false);
    fn();
  };

  return (
    <header className="sticky top-0 z-40 w-full max-w-full h-[64px] xl:h-[72px]">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[#FFFFF0]/95 backdrop-blur-md ${
          isScrolled ? 'header-fade-mask' : 'border-b border-[#D9D9D9]'
        }`}
      />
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
          aria-label={t.nav.menu}
          className="hidden xl:flex items-center gap-[28px] text-[15px] font-semibold text-[#4A3F35]"
        >
          <button
            type="button"
            onClick={onGoHome}
            className={`relative inline-flex items-center h-[38px] leading-none transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activePage === 'home' ? 'text-[#C9A86A]' : 'hover:text-[#A67C52]'
            }`}
          >
            {t.nav.home}
            {activePage === 'home' && (
              <span className="absolute inset-x-0 bottom-[5px] h-[2px] rounded-full bg-[#C9A86A]" />
            )}
          </button>

          <button
            type="button"
            onClick={onGoCatalog}
            className={`relative inline-flex items-center h-[38px] leading-none transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activePage === 'catalog' ? 'text-[#C9A86A]' : 'hover:text-[#A67C52]'
            }`}
          >
            {t.nav.products}
            {activePage === 'catalog' && (
              <span className="absolute inset-x-0 bottom-[5px] h-[2px] rounded-full bg-[#C9A86A]" />
            )}
          </button>

          <button
            type="button"
            onClick={onGoAbout}
            className={`relative inline-flex items-center h-[38px] leading-none transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activePage === 'about' ? 'text-[#C9A86A]' : 'hover:text-[#A67C52]'
            }`}
          >
            {t.nav.about}
            {activePage === 'about' && (
              <span className="absolute inset-x-0 bottom-[5px] h-[2px] rounded-full bg-[#C9A86A]" />
            )}
          </button>

          <button
            type="button"
            onClick={onGoFaq}
            className={`relative inline-flex items-center h-[38px] leading-none transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activePage === 'faq' ? 'text-[#C9A86A]' : 'hover:text-[#A67C52]'
            }`}
          >
            {t.nav.faq}
            {activePage === 'faq' && (
              <span className="absolute inset-x-0 bottom-[5px] h-[2px] rounded-full bg-[#C9A86A]" />
            )}
          </button>

          <button
            type="button"
            onClick={onGoContact}
            className={`relative inline-flex items-center h-[38px] leading-none transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activePage === 'contact' ? 'text-[#C9A86A]' : 'hover:text-[#A67C52]'
            }`}
          >
            {t.nav.contact}
            {activePage === 'contact' && (
              <span className="absolute inset-x-0 bottom-[5px] h-[2px] rounded-full bg-[#C9A86A]" />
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
            className="hidden xl:inline-flex items-center justify-center gap-1.5 h-[38px] px-[16px] py-[10px] rounded-full bg-[#4A3F35] hover:bg-[#A67C52] border border-[#4A3F35] hover:border-[#A67C52] text-white text-[14px] leading-none font-semibold cursor-pointer transition-all duration-200 whitespace-nowrap shrink-0"
          >
            <ScanBarcode className="w-4 h-4 text-[#C9A86A] shrink-0" />
            <span>{t.nav.scanner}</span>
          </button>

          {/* Panier */}
          <button
            type="button"
            onClick={() => closeAndRun(onGoOrder)}
            aria-label={t.nav.cart}
            className="inline-flex items-center justify-center gap-1.5 h-[38px] px-2.5 sm:px-[16px] py-[10px] rounded-full bg-[#4A3F35] hover:bg-[#A67C52] border border-[#4A3F35] hover:border-[#A67C52] text-white text-[14px] leading-none font-semibold cursor-pointer transition-all duration-200 whitespace-nowrap shrink-0"
          >
            <ShoppingCart className="w-4 h-4 text-[#C9A86A] shrink-0" />
            <span className="hidden sm:inline">{t.nav.cart}</span>
            <span className="font-tabular text-[#C9A86A] font-bold">{cartCount}</span>
          </button>

          {/* Multilingual Selector */}
          <div className="hidden xl:flex items-center shrink-0">
            <LanguageSelector lang={lang} onSelectLang={onSelectLang} variant="desktop" />
          </div>

          {/* PWA Install Button (compact icon on xl, icon+label on 2xl) */}
          <PWAInstallButton lang={lang} variant="header" />

          {/* WhatsApp */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="inline-flex items-center justify-center gap-1.5 h-[38px] w-[38px] sm:w-auto sm:px-[18px] py-[10px] rounded-full bg-[#25D366] hover:bg-[#1EBE57] text-white text-[14px] leading-none font-bold shadow-[0_4px_14px_rgba(37,211,102,0.28)] transition-all duration-200 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-white shrink-0" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>

          {/* Burger Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.menu}
            aria-expanded={mobileMenuOpen}
            className="xl:hidden inline-flex items-center justify-center h-[38px] w-[38px] rounded-full bg-[#4A3F35] hover:bg-[#A67C52] text-white cursor-pointer shrink-0 transition-colors"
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
          className="xl:hidden relative z-50 w-full bg-[#FFFFF0] border-b border-[#D9D9D9] px-6 py-4 space-y-1.5 shadow-[0px_14px_30px_rgba(74,63,53,0.12)]"
        >
          <button
            type="button"
            onClick={() => closeAndRun(onGoHome)}
            className={`w-full text-start px-3.5 py-2.5 rounded-xl text-[15px] font-semibold cursor-pointer transition-colors ${
              activePage === 'home'
                ? 'bg-[#E8DCC8] text-[#111111] border border-[#C9A86A]'
                : 'text-[#4A3F35] hover:bg-[#E8DCC8]/60'
            }`}
          >
            {t.nav.home}
          </button>

          <button
            type="button"
            onClick={() => closeAndRun(onGoCatalog)}
            className={`w-full text-start px-3.5 py-2.5 rounded-xl text-[15px] font-semibold cursor-pointer transition-colors ${
              activePage === 'catalog'
                ? 'bg-[#E8DCC8] text-[#111111] border border-[#C9A86A]'
                : 'text-[#4A3F35] hover:bg-[#E8DCC8]/60'
            }`}
          >
            {t.nav.products}
          </button>

          <button
            type="button"
            onClick={() => closeAndRun(onGoAbout)}
            className={`w-full text-start px-3.5 py-2.5 rounded-xl text-[15px] font-semibold cursor-pointer transition-colors ${
              activePage === 'about'
                ? 'bg-[#E8DCC8] text-[#111111] border border-[#C9A86A]'
                : 'text-[#4A3F35] hover:bg-[#E8DCC8]/60'
            }`}
          >
            {t.nav.about}
          </button>

          <button
            type="button"
            onClick={() => closeAndRun(onGoFaq)}
            className={`w-full text-start px-3.5 py-2.5 rounded-xl text-[15px] font-semibold cursor-pointer transition-colors ${
              activePage === 'faq'
                ? 'bg-[#E8DCC8] text-[#111111] border border-[#C9A86A]'
                : 'text-[#4A3F35] hover:bg-[#E8DCC8]/60'
            }`}
          >
            {t.nav.faq}
          </button>

          <button
            type="button"
            onClick={() => closeAndRun(onGoContact)}
            className={`w-full text-start px-3.5 py-2.5 rounded-xl text-[15px] font-semibold cursor-pointer transition-colors ${
              activePage === 'contact'
                ? 'bg-[#E8DCC8] text-[#111111] border border-[#C9A86A]'
                : 'text-[#4A3F35] hover:bg-[#E8DCC8]/60'
            }`}
          >
            {t.nav.contact}
          </button>

          <div className="pt-2.5 mt-2 border-t border-[#D9D9D9] space-y-2.5">
            <button
              type="button"
              onClick={() => closeAndRun(onOpenScanner)}
              className="w-full h-[38px] px-[16px] py-[10px] rounded-full bg-[#4A3F35] hover:bg-[#A67C52] text-white text-[14px] leading-none font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <ScanBarcode className="w-4 h-4 text-[#C9A86A] shrink-0" />
              <span>{t.nav.scanner}</span>
            </button>

            <PWAInstallButton lang={lang} variant="menu" />

            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#C9A86A] mb-1.5">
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
