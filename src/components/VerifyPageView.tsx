import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BadgeCheck,
  Car,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  Download,
  Droplets,
  FileText,
  Gauge,
  Globe,
  Loader2,
  MapPin,
  Menu,
  MessageCircle,
  Package,
  Phone,
  RotateCcw,
  ShieldCheck,
  ShieldX,
  ShoppingCart,
  X,
  XCircle,
  Flag,
} from 'lucide-react';
import { Language, STORE_INFO, buildWhatsAppUrl } from '../data/motorxiaData';
import { getTranslations, isRtlLanguage } from '../i18n/translations';
import { LanguageSelector } from './LanguageSelector';
import storefrontAgadirImg from '../assets/images/motorxia_storefront_agadir_1798022817912.jpg';

/**
 * External Site 2 (Stebelhajesudd) verification API endpoint.
 * Empty by default until Site 2 is connected — zero hardcoded products in Site 1.
 */
const SITE2_VERIFY_API_URL =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env
    ?.VITE_SCANNER_VERIFY_URL ?? '';

// Temporary test rule requested by user until Site 2 API is connected
const TEMP_VALID_TEST_CODE = 'MX240512A789';

export interface VerifiedProductData {
  code: string;
  brand?: string;
  name: string;
  type?: string;
  size?: string;
  viscosity?: string;
  norm?: string;
  application?: string;
  ref?: string;
  lot?: string;
  exp?: string;
  price?: number | string;
  currency?: string;
  inStock?: boolean;
  image?: string;
  pdfUrl?: string;
  verifiedAt?: string;
  storeName?: string;
  storeAddress?: string;
  storeHours?: string;
  storePhone?: string;
  storeMapUrl?: string;
}

type VerifyStatus =
  | { state: 'missing_code' }
  | { state: 'loading' }
  | { state: 'awaiting_site2' }
  | { state: 'authentic'; data: VerifiedProductData }
  | { state: 'not_found' }
  | { state: 'error' };

interface VerifyPageViewProps {
  code: string;
  lang: Language;
  onSelectLang: (lang: Language) => void;
  onVisitWebsite: () => void;
  onGoOrder: () => void;
  onRescan: () => void;
  onVerifyCode?: (nextCode: string) => void;
}

const DEFAULT_DIRECTIONS_URL =
  'https://www.openstreetmap.org/directions?to=30.3910%2C-9.5000';

const DEFAULT_MAP_EMBED_URL =
  'https://www.openstreetmap.org/export/embed.html?bbox=-9.5200%2C30.3800%2C-9.4800%2C30.4020&layer=mapnik&marker=30.3910%2C-9.5000';

export const VerifyPageView: React.FC<VerifyPageViewProps> = ({
  code,
  lang,
  onSelectLang,
  onVisitWebsite,
  onGoOrder,
  onRescan,
  onVerifyCode,
}) => {
  const isAr = isRtlLanguage(lang);
  const t = getTranslations(lang);
  const cleanCode = code.trim();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAllSpecs, setShowAllSpecs] = useState(false);
  const [copied, setCopied] = useState(false);
  const [retryOpen, setRetryOpen] = useState(false);
  const [retryCode, setRetryCode] = useState('');
  const retryInputRef = React.useRef<HTMLInputElement | null>(null);

  const [status, setStatus] = useState<VerifyStatus>(() => {
    if (!cleanCode) return { state: 'missing_code' };
    if (!SITE2_VERIFY_API_URL) {
      return cleanCode.toUpperCase() === TEMP_VALID_TEST_CODE
        ? {
            state: 'authentic',
            data: { code: cleanCode, name: 'Produit MOTORXIA OIL', brand: 'MOTORXIA OIL' },
          }
        : { state: 'not_found' };
    }
    return { state: 'loading' };
  });

  const [scannedAt] = useState(() => new Date());
  const dateLocaleMap: Record<Language, string> = {
    fr: 'fr-FR',
    ar: 'ar-MA',
    en: 'en-GB',
    es: 'es-ES',
    de: 'de-DE',
    it: 'it-IT',
    pt: 'pt-PT',
    tr: 'tr-TR',
  };
  const scannedTimestamp = scannedAt.toLocaleString(dateLocaleMap[lang] || 'fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  useEffect(() => {
    let active = true;

    async function verifyCode() {
      setRetryOpen(false);
      setRetryCode('');
      if (!cleanCode) {
        setShowAllSpecs(false);
        setCopied(false);
        setStatus({ state: 'missing_code' });
        return;
      }

      if (!SITE2_VERIFY_API_URL) {
        if (cleanCode.toUpperCase() === TEMP_VALID_TEST_CODE) {
          setStatus({
            state: 'authentic',
            data: { code: cleanCode, name: 'Produit MOTORXIA OIL', brand: 'MOTORXIA OIL' },
          });
        } else {
          setStatus({ state: 'not_found' });
        }
        return;
      }

      setStatus({ state: 'loading' });
      try {
        const sep = SITE2_VERIFY_API_URL.includes('?') ? '&' : '?';
        const res = await fetch(
          `${SITE2_VERIFY_API_URL}${sep}code=${encodeURIComponent(cleanCode)}`,
          { method: 'GET' }
        );
        if (!active) return;

        if (res.status === 404) {
          setStatus({ state: 'not_found' });
          return;
        }
        if (!res.ok) {
          setStatus({ state: 'error' });
          return;
        }

        const payload = (await res.json()) as {
          found?: boolean;
          verified?: boolean;
          product?: VerifiedProductData;
        } & Partial<VerifiedProductData>;

        const product =
          payload.product ?? (payload.name ? (payload as VerifiedProductData) : null);

        if (payload.found === false || payload.verified === false || !product || !product.name) {
          setStatus({ state: 'not_found' });
          return;
        }

        setStatus({
          state: 'authentic',
          data: {
            ...product,
            code: product.code || cleanCode,
          },
        });
      } catch {
        if (active) setStatus({ state: 'error' });
      }
    }

    void verifyCode();
    return () => {
      active = false;
    };
  }, [cleanCode]);

  useEffect(() => {
    if (retryOpen) {
      window.setTimeout(() => retryInputRef.current?.focus(), 40);
    }
  }, [retryOpen]);

  const handleOpenRetry = () => {
    setRetryCode('');
    setRetryOpen(true);
    window.setTimeout(() => retryInputRef.current?.focus(), 40);
  };

  const handleRetrySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = retryCode.trim();
    if (!trimmed) {
      retryInputRef.current?.focus();
      return;
    }
    if (onVerifyCode) {
      onVerifyCode(trimmed);
    } else {
      setRetryOpen(false);
    }
  };

  const handleCopyCode = async () => {
    const value = cleanCode || '—';
    if (value === '—') return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API restricted
    }
  };

  const handleScrollToSpecs = () => {
    setShowAllSpecs(true);
    const el = document.getElementById('verify-specs-card');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const verifiedData = status.state === 'authentic' ? status.data : null;
  const storeName = verifiedData?.storeName || 'MOTORXIA OIL - Agadir';
  const storeAddress =
    verifiedData?.storeAddress || t.common.address;
  const storeHours =
    verifiedData?.storeHours || t.common.hours;
  const storePhone = verifiedData?.storePhone || STORE_INFO.phoneDisplay;
  const directionsUrl = verifiedData?.storeMapUrl || DEFAULT_DIRECTIONS_URL;

  const whatsappMessage = verifiedData
    ? `Salam ${STORE_INFO.brand}, j'ai vérifié le produit ${verifiedData.name} (Code : ${cleanCode}). Je souhaite plus d'informations.`
    : cleanCode
      ? `Salam ${STORE_INFO.brand}, je souhaite vérifier le code QR produit : ${cleanCode}.`
      : `Salam ${STORE_INFO.brand}, je souhaite vérifier l'authenticité d'un produit MOTORXIA OIL.`;

  const waUrl = buildWhatsAppUrl(whatsappMessage);

  const reportCounterfeitUrl = buildWhatsAppUrl(
    `Salam ${STORE_INFO.brand}, je souhaite SIGNALER UNE CONTREFAÇON détectée lors du scan QR.\nCode scanné : ${cleanCode || 'N/A'}`
  );

  // Full RED error screen (white background + red top bar) when the scanned code is invalid
  if (status.state === 'not_found') {
    return (
      <div
        dir={isAr ? 'rtl' : 'ltr'}
        className="min-h-screen w-full bg-white text-slate-900 flex flex-col"
      >
        {/* Brand Header (4489 Marine Blue -> 0942 Blue Lake smooth gradient) */}
        <header className="relative z-20 w-full bg-[linear-gradient(180deg,#172E57_0%,#1F3D73_42%,#44739D_84%,rgba(68,115,157,0.35)_96%,rgba(255,255,255,0)_100%)] pb-2.5 backdrop-blur-[8px]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 min-h-[72px] lg:min-h-[88px] py-2.5 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onVisitWebsite}
              className="flex items-center gap-3 cursor-pointer"
            >
              <img
                src="/assets/motorxia/logo-nobg.png"
                alt="MOTORXIA OIL"
                referrerPolicy="no-referrer"
                className="h-[48px] lg:h-[64px] w-auto object-contain select-none shrink-0"
              />
              <div className="text-start leading-none">
                <span className="block font-display text-[16px] sm:text-[19px] font-black italic tracking-[0.04em] text-[#FFC107] whitespace-nowrap">
                  MOTORXIA OIL
                </span>
                <span className="block text-[9px] sm:text-[10px] font-bold text-white/90 font-ar mt-0.5 text-end">
                  زيت المحركات
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={t.nav.menu}
              className="w-9 h-9 rounded-lg hover:bg-white/10 inline-flex items-center justify-center text-white cursor-pointer transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>

          {menuOpen && (
            <div className="absolute top-full inset-x-0 bg-[#172E57]/98 backdrop-blur-md border-b border-white/15 shadow-xl">
              <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex flex-col gap-2 text-xs font-bold text-white">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onVisitWebsite();
                  }}
                  className="text-start py-2 px-3 rounded-lg hover:bg-white/10 cursor-pointer"
                >
                  {t.common.officialWebsite}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onRescan();
                  }}
                  className="text-start py-2 px-3 rounded-lg hover:bg-white/10 cursor-pointer"
                >
                  {t.verify.rescanAnother}
                </button>
                <div className="pt-2 border-t border-white/10">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-red-200/80 mb-1.5 px-1">
                    {t.nav.language}
                  </p>
                  <LanguageSelector
                    lang={lang}
                    onSelectLang={(next) => {
                      setMenuOpen(false);
                      onSelectLang(next);
                    }}
                    variant="menu"
                  />
                </div>
              </div>
            </div>
          )}
        </header>

        {/* Top RED Alert Bar */}
        <div className="w-full bg-gradient-to-r from-[#dc2626] via-[#b91c1c] to-[#991b1b] px-4 py-3.5 text-white flex items-center justify-center gap-2.5 shadow-md">
          <XCircle className="w-6 h-6 shrink-0" />
          <span className={`text-[15px] font-black tracking-wide ${isAr ? 'font-ar' : ''}`}>
            {t.verify.nonAuthenticTitle}
          </span>
        </div>

        {/* Center Red Warning Content (Zero product data) */}
        <div className="flex-1 w-full max-w-2xl mx-auto px-4 sm:px-6 py-5 sm:py-8 flex flex-col justify-between gap-5">
            <div className="rounded-2xl bg-white border-2 border-red-300 p-6 text-center shadow-[0_12px_32px_rgba(220,38,38,0.12)] space-y-4">
              {/* Large Glowing Red Icon */}
              <div className="mx-auto w-24 h-24 rounded-full bg-red-100 border-4 border-red-200 flex items-center justify-center shadow-[0_0_32px_rgba(220,38,38,0.28)]">
                <ShieldX className="w-12 h-12 text-[#dc2626]" />
              </div>

              <div className="space-y-2">
                <h1 className={`text-lg font-black text-[#991b1b] leading-snug ${isAr ? 'font-ar' : ''}`}>
                  {t.verify.nonAuthenticHeadline}
                </h1>
                <p className={`text-sm font-semibold text-red-700 leading-relaxed ${isAr ? 'font-ar' : ''}`}>
                  {t.verify.nonAuthenticSub}
                </p>
              </div>

              {/* Warning Callout Box */}
              <div className="rounded-xl bg-red-600 text-white px-4 py-3.5 text-start flex items-start gap-2.5 shadow-md">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-200" />
                <p className={`text-xs font-extrabold leading-relaxed ${isAr ? 'font-ar' : ''}`}>
                  {t.verify.warning}
                </p>
              </div>

              {/* Scanned Code Display */}
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 flex items-center justify-between gap-2">
                <div className="text-start min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-red-500">
                    {t.verify.scannedCode}
                  </p>
                  <p dir="ltr" className="text-sm font-mono font-black text-[#991b1b] truncate text-start">
                    {cleanCode || '—'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-red-100 border border-red-200 text-[10px] font-bold text-red-700 cursor-pointer shrink-0 transition-colors"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copied ? t.common.copied : t.common.copy}</span>
                </button>
              </div>
            </div>

            {/* Primary Restart Actions: 1. Gold Scanner, 2. White 4224 Retry, 3. Retour à l'accueil */}
            <div className="space-y-3">
              {/* 1. Bouton principal: Scanner un autre produit */}
              <button
                type="button"
                onClick={() => {
                  setRetryOpen(false);
                  setRetryCode('');
                  onRescan();
                }}
                className="w-full h-[48px] px-6 rounded-[12px] bg-[linear-gradient(135deg,#FFB300_0%,#FFC107_50%,#FFD54F_100%)] text-[#0A1A3A] text-[16px] font-bold leading-none shadow-[0_10px_28px_rgba(255,179,0,0.42)] hover:brightness-105 hover:-translate-y-[2px] hover:shadow-[0_14px_34px_rgba(255,179,0,0.52)] active:translate-y-0 inline-flex items-center justify-center gap-2.5 cursor-pointer transition-all duration-200"
              >
                <span aria-hidden="true" className="text-[18px] leading-none">
                  📸
                </span>
                <span className={isAr ? 'font-ar' : ''}>
                  {isAr ? 'مسح منتج آخر' : 'Scanner un autre produit'}
                </span>
              </button>

              {/* 2. Bouton secondaire: Réessayer avec un autre code */}
              <button
                type="button"
                onClick={handleOpenRetry}
                className="w-full h-[48px] px-6 rounded-[12px] bg-white hover:bg-[#F2F6FA] border-2 border-[#0A439C] text-[#0A439C] text-[16px] font-bold leading-none shadow-[0_4px_14px_rgba(10,67,156,0.1)] hover:-translate-y-[1px] active:translate-y-0 inline-flex items-center justify-center gap-2 cursor-pointer transition-all duration-200"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span className={isAr ? 'font-ar' : ''}>
                  {isAr ? 'إعادة المحاولة برمز آخر' : 'Réessayer avec un autre code'}
                </span>
              </button>

              {/* Inline empty field revealed on "Réessayer avec un autre code" (zero reload) */}
              {retryOpen && (
                <form
                  onSubmit={handleRetrySubmit}
                  className="rounded-2xl bg-[#F8F9FA] border border-[#0A439C]/30 p-3.5 shadow-[0_6px_18px_rgba(10,67,156,0.08)] space-y-2.5"
                >
                  <label
                    htmlFor="retry-verify-code"
                    className={`block text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A439C] ${isAr ? 'font-ar tracking-normal' : ''}`}
                  >
                    {isAr ? 'أدخل الرمز الجديد' : 'Nouveau code de vérification'}
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      ref={retryInputRef}
                      id="retry-verify-code"
                      type="text"
                      value={retryCode}
                      onChange={(e) => setRetryCode(e.target.value)}
                      placeholder={t.scanner.codePlaceholder}
                      dir="ltr"
                      className="flex-1 h-[46px] px-3.5 rounded-[12px] bg-white border border-[#44739D]/35 text-[#111111] font-mono text-sm placeholder:font-sans placeholder:text-[#44739D]/60 focus:outline-none focus:ring-2 focus:ring-[#0A439C] focus:border-[#0A439C]"
                    />
                    <button
                      type="submit"
                      className="h-[46px] px-6 rounded-[12px] bg-[#0A439C] hover:bg-[#08357C] text-white text-[14px] font-bold cursor-pointer whitespace-nowrap transition-colors"
                    >
                      {t.scanner.validate}
                    </button>
                  </div>
                </form>
              )}

              {/* 3. Petit lien: Retour à l'accueil */}
              <div className="text-center pt-0.5">
                <button
                  type="button"
                  onClick={onVisitWebsite}
                  className={`inline-flex items-center justify-center py-1 px-2 text-[13px] font-semibold text-[#0A439C] hover:text-[#08357C] hover:underline cursor-pointer transition-colors ${isAr ? 'font-ar' : ''}`}
                >
                  {isAr ? 'العودة إلى الرئيسية' : "Retour à l'accueil"}
                </button>
              </div>

              {/* Support actions: Signaler une contrefaçon & WhatsApp */}
              <div className="pt-2 border-t border-slate-200/80 space-y-2.5">
                <a
                  href={reportCounterfeitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full rounded-xl bg-gradient-to-r from-[#ef4444] to-[#dc2626] hover:brightness-95 text-white px-4 py-3 shadow-[0_6px_16px_rgba(220,38,38,0.28)] flex items-center justify-between gap-3 transition-all"
                >
                  <div className="flex items-center gap-3 text-start">
                    <span className="w-10 h-10 rounded-full border-2 border-white/80 inline-flex items-center justify-center shrink-0">
                      <Flag className="w-5 h-5" />
                    </span>
                    <span className={`text-[14px] font-black ${isAr ? 'font-ar' : ''}`}>
                      {t.verify.reportCounterfeit}
                    </span>
                  </div>
                  <ChevronRight className={`w-5 h-5 text-white shrink-0 ${isAr ? 'rotate-180' : ''}`} />
                </a>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full rounded-[12px] bg-[#25D366] hover:bg-[#1FB858] text-white px-4 py-3 shadow-[0_8px_22px_rgba(37,211,102,0.32)] flex items-center justify-between gap-3 hover:-translate-y-[2px] transition-all duration-200"
                >
                  <div className="flex items-center gap-3 text-start">
                    <span className="w-10 h-10 rounded-full border-2 border-white/85 inline-flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-[14px] font-black leading-tight">
                        WhatsApp
                      </p>
                      <p className="text-[10.5px] text-white/95 leading-tight mt-0.5">
                        {t.verify.whatsappHelp}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 text-white shrink-0 ${isAr ? 'rotate-180' : ''}`} />
                </a>
              </div>
            </div>
        </div>
      </div>
    );
  }

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="min-h-screen w-full bg-[#F8F9FA] text-[#111111] flex flex-col"
    >
      {/* 1. Full-width Brand Header (4489 Marine Blue -> 0942 Blue Lake dissolving into #F8F9FA) */}
      <header className="relative z-20 w-full bg-[linear-gradient(180deg,#172E57_0%,#1F3D73_42%,#44739D_80%,rgba(68,115,157,0.22)_94%,rgba(248,249,250,0)_100%)] pb-4 backdrop-blur-[8px]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 min-h-[72px] lg:min-h-[88px] py-2.5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onVisitWebsite}
            className="flex items-center gap-3 cursor-pointer"
          >
            <img
              src="/assets/motorxia/logo-nobg.png"
              alt="MOTORXIA OIL"
              referrerPolicy="no-referrer"
              className="h-[48px] lg:h-[64px] w-auto object-contain select-none shrink-0"
            />
            <div className="text-start leading-none">
              <span className="block font-display text-[16px] sm:text-[19px] font-black italic tracking-[0.04em] text-[#FFC107] whitespace-nowrap">
                MOTORXIA OIL
              </span>
              <span className="block text-[9px] sm:text-[10px] font-bold text-white/90 font-ar mt-0.5 text-end">
                زيت المحركات
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={t.nav.menu}
            className="w-9 h-9 rounded-lg hover:bg-white/10 inline-flex items-center justify-center text-white cursor-pointer transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>

        {menuOpen && (
          <div className="absolute top-full inset-x-0 bg-[#172E57]/98 backdrop-blur-md border-b border-white/15 shadow-xl">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex flex-col gap-2 text-xs font-bold text-white">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onVisitWebsite();
                }}
                className="text-start py-2 px-3 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                {t.common.officialWebsite}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onGoOrder();
                }}
                className="text-start py-2 px-3 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                {t.verify.requestProductFr}
              </button>
              <div className="pt-2 border-t border-white/10">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 px-1">
                  {t.nav.language}
                </p>
                <LanguageSelector
                  lang={lang}
                  onSelectLang={(next) => {
                    setMenuOpen(false);
                    onSelectLang(next);
                  }}
                  variant="menu"
                />
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Responsive Content */}
      <div className="flex-1 w-full max-w-3xl mx-auto px-3 sm:px-6 pt-1 pb-6 sm:pt-2 sm:pb-8 space-y-3">
          {/* 2. Top Status Banner + Primary Rescan Action */}
          {status.state === 'authentic' && (
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleScrollToSpecs}
                className="w-full rounded-xl border border-[#b7ebc3] bg-[#eaf9ed] px-4 py-3 flex items-center justify-between gap-3 text-start cursor-pointer shadow-[0_4px_14px_rgba(24,165,74,0.1)]"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-6 h-6 text-[#18a54a] shrink-0" />
                  <div>
                    <p className="text-[14px] font-extrabold text-[#127a37] leading-tight">
                      {t.verify.authenticTitle}
                    </p>
                    <p className="text-[11px] text-[#2c6f43] leading-tight mt-0.5">
                      {t.verify.scannedOn}{' '}
                      {verifiedData?.verifiedAt || scannedTimestamp}
                    </p>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 text-[#18a54a] shrink-0 ${isAr ? 'rotate-180' : ''}`} />
              </button>

              {/* Prominent Focal Action: Scanner un autre produit */}
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={onRescan}
                  className="w-full h-[48px] px-6 rounded-[12px] bg-[linear-gradient(135deg,#FFB300_0%,#FFC107_50%,#FFD54F_100%)] text-[#0A1A3A] text-[16px] font-bold leading-none shadow-[0_10px_28px_rgba(255,179,0,0.42)] hover:brightness-105 hover:-translate-y-[2px] hover:shadow-[0_14px_34px_rgba(255,179,0,0.52)] active:translate-y-0 inline-flex items-center justify-center gap-2.5 cursor-pointer transition-all duration-200"
                >
                  <span aria-hidden="true" className="text-[18px] leading-none">
                    📸
                  </span>
                  <span className={isAr ? 'font-ar' : ''}>
                    {isAr ? 'مسح منتج آخر' : 'Scanner un autre produit'}
                  </span>
                </button>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={onVisitWebsite}
                    className={`inline-flex items-center justify-center py-1 px-2 text-[13px] font-semibold text-[#0A439C] hover:text-[#08357C] hover:underline cursor-pointer transition-colors ${isAr ? 'font-ar' : ''}`}
                  >
                    {isAr ? 'العودة إلى الرئيسية' : "Retour à l'accueil"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {status.state === 'loading' && (
            <div className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 flex items-center gap-2.5">
              <Loader2 className="w-5 h-5 text-[#d4a017] animate-spin shrink-0" />
              <div>
                <p className="text-[13px] font-extrabold text-slate-900 leading-tight">
                  {t.verify.verifying}
                </p>
                <p dir="ltr" className="text-[11px] font-mono text-slate-500 text-start">
                  {cleanCode}
                </p>
              </div>
            </div>
          )}

          {(status.state === 'awaiting_site2' || status.state === 'error' || status.state === 'missing_code') && (
            <div className="w-full rounded-xl border border-[#f5d88b] bg-[#fef9e7] px-3.5 py-2.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="w-5 h-5 text-[#b8860b] shrink-0" />
                <div>
                  <p className="text-[13px] font-extrabold text-[#7c5800] leading-tight">
                    {status.state === 'missing_code'
                      ? t.verify.missingCode
                      : status.state === 'error'
                        ? t.verify.site2Error
                        : t.verify.awaitingSite2}
                  </p>
                  <p className="text-[11px] text-[#8a6508] leading-tight mt-0.5">
                    {t.verify.awaitingSite2Sub}
                  </p>
                </div>
              </div>
              <ChevronRight className={`w-4 h-4 text-[#b8860b] shrink-0 ${isAr ? 'rotate-180' : ''}`} />
            </div>
          )}

          {/* 3. Product Summary Card (ALWAYS rendered in exact mockup layout; empty slots until Site 2 connects) */}
          <div className="rounded-2xl bg-white border border-[#44739D]/20 p-3.5 shadow-[0_4px_16px_rgba(68,115,157,0.06)]">
            <div className="flex items-start gap-3">
              <div className="w-[88px] h-[108px] rounded-xl bg-[#F2F6FA] border border-[#44739D]/15 flex items-center justify-center p-1.5 shrink-0 overflow-hidden">
                {verifiedData?.image ? (
                  <img
                    src={verifiedData.image}
                    alt={verifiedData.name}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-[#44739D]/50 gap-1">
                    <Package className="w-8 h-8" />
                    <span className="text-[8px] font-bold uppercase tracking-wider text-[#44739D]">
                      Site 2
                    </span>
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-extrabold text-[#44739D]">
                    {verifiedData?.brand || 'MOTORXIA OIL'}
                  </span>

                  {status.state === 'authentic' ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#e6f7ea] border border-[#b7ebc3] text-[9px] font-black text-[#127a37] whitespace-nowrap shrink-0">
                      <Check className="w-2.5 h-2.5" />
                      {t.common.verified}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-[9px] font-bold text-slate-500 whitespace-nowrap shrink-0">
                      {t.common.pending}
                    </span>
                  )}
                </div>

                <h1 className="mt-0.5 text-[15px] font-black text-slate-900 leading-tight truncate">
                  {verifiedData?.name || t.verify.site2ProductPlaceholder}
                </h1>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {verifiedData?.type || '—'}
                </p>

                <div className="mt-1.5 flex flex-wrap gap-1">
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-bold text-slate-700">
                    {verifiedData?.size || '—'}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-bold text-slate-700">
                    {verifiedData?.viscosity || '—'}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-bold text-slate-700">
                    {verifiedData?.norm || '—'}
                  </span>
                </div>

                <div className="mt-2 space-y-0.5 text-[10.5px] leading-tight text-slate-600 font-mono">
                  <p>
                    <span className="text-slate-400 font-sans">Réf : </span>
                    <span className="text-slate-800 font-semibold">{verifiedData?.ref || '—'}</span>
                  </p>
                  <p>
                    <span className="text-slate-400 font-sans">Lot : </span>
                    <span className="text-slate-800 font-semibold">{verifiedData?.lot || '—'}</span>
                  </p>
                  <p>
                    <span className="text-slate-400 font-sans">EXP : </span>
                    <span className="text-slate-800 font-semibold">{verifiedData?.exp || '—'}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Fiche technique Card */}
          <div
            id="verify-specs-card"
            className="rounded-2xl bg-white border border-[#44739D]/20 p-3.5 shadow-[0_4px_16px_rgba(68,115,157,0.06)]"
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#44739D]/15">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#0A439C]" />
                <h2 className="text-[13.5px] font-extrabold text-[#0A439C]">
                  {t.verify.specsTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowAllSpecs((prev) => !prev)}
                className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#0A439C] cursor-pointer"
              >
                <span>{showAllSpecs ? t.verify.collapse : t.verify.showAll}</span>
                <ChevronRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
              </button>
            </div>

            <div className="divide-y divide-slate-100 text-[12px]">
              <div className="py-2 grid grid-cols-[1fr_1.1fr] items-center gap-2">
                <span className="inline-flex items-center gap-2 text-slate-600">
                  <Droplets className="w-3.5 h-3.5 text-[#0284c7] shrink-0" />
                  {t.verify.viscosity}
                </span>
                <span className="font-bold text-slate-900">{verifiedData?.viscosity || '—'}</span>
              </div>

              <div className="py-2 grid grid-cols-[1fr_1.1fr] items-center gap-2">
                <span className="inline-flex items-center gap-2 text-slate-600">
                  <BadgeCheck className="w-3.5 h-3.5 text-slate-700 shrink-0" />
                  {t.verify.norm}
                </span>
                <span className="font-bold text-slate-900">{verifiedData?.norm || '—'}</span>
              </div>

              <div className="py-2 grid grid-cols-[1fr_1.1fr] items-center gap-2">
                <span className="inline-flex items-center gap-2 text-slate-600">
                  <Gauge className="w-3.5 h-3.5 text-slate-700 shrink-0" />
                  {t.verify.type}
                </span>
                <span className="font-bold text-slate-900">{verifiedData?.type || '—'}</span>
              </div>

              <div className="py-2 grid grid-cols-[1fr_1.1fr] items-center gap-2">
                <span className="inline-flex items-center gap-2 text-slate-600">
                  <Car className="w-3.5 h-3.5 text-slate-700 shrink-0" />
                  {t.verify.application}
                </span>
                <span className="font-bold text-slate-900">{verifiedData?.application || '—'}</span>
              </div>

              {showAllSpecs && (
                <>
                  <div className="py-2 grid grid-cols-[1fr_1.1fr] items-center gap-2">
                    <span className="text-slate-600">Lot</span>
                    <span className="font-mono font-bold text-slate-900">{verifiedData?.lot || '—'}</span>
                  </div>
                  <div className="py-2 grid grid-cols-[1fr_1.1fr] items-center gap-2">
                    <span className="text-slate-600">EXP</span>
                    <span className="font-mono font-bold text-slate-900">{verifiedData?.exp || '—'}</span>
                  </div>
                </>
              )}
            </div>

            {verifiedData?.pdfUrl ? (
              <a
                href={verifiedData.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 w-full h-9 rounded-lg bg-[#efefef] hover:bg-[#e5e7eb] text-slate-800 text-[11.5px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>
                  {t.verify.downloadPdf}
                </span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="mt-2.5 w-full h-9 rounded-lg bg-[#f3f4f6] text-slate-400 text-[11.5px] font-bold inline-flex items-center justify-center gap-1.5 cursor-not-allowed"
              >
                <Download className="w-3.5 h-3.5" />
                <span>
                  {t.verify.downloadPdf}
                </span>
              </button>
            )}
          </div>

          {/* 5. Prix conseillé Card */}
          <div className="rounded-2xl bg-white border border-slate-200/80 px-3.5 py-3 shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold text-slate-500 leading-none">
                {t.verify.priceLabel}
              </p>
              <p className="mt-1.5 text-[18px] font-black text-slate-900 leading-none">
                {t.common.priceOnRequest}
              </p>
            </div>

            {verifiedData ? (
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold ${
                  verifiedData.inStock === false
                    ? 'bg-red-50 text-red-700 border border-red-200'
                    : 'bg-[#e8f8ed] text-[#147a38] border border-[#b7ebc3]'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    verifiedData.inStock === false ? 'bg-red-500' : 'bg-[#18a54a]'
                  }`}
                />
                {verifiedData.inStock === false
                  ? t.common.outOfStock
                  : t.common.available}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-500 border border-slate-200">
                <span className="w-2 h-2 rounded-full bg-slate-400" />
                {t.common.pending}
              </span>
            )}
          </div>

          {/* 6. Point de vente vérifié Card (3-column: Storefront photo | Details + Itinéraire | Mini-map) */}
          <div className="rounded-2xl bg-white border border-[#44739D]/20 p-3.5 shadow-[0_4px_16px_rgba(68,115,157,0.06)] space-y-2.5">
            <div className="flex items-center gap-1.5 text-[12px] font-extrabold text-[#0A439C]">
              <MapPin className="w-4 h-4 text-[#0A439C]" />
              <span>{t.verify.verifiedStore}</span>
            </div>

            <div className="grid grid-cols-[76px_1fr] sm:grid-cols-[88px_1fr_110px] gap-2.5 items-stretch">
              <div className="rounded-lg overflow-hidden border border-[#44739D]/20 bg-[#F2F6FA]">
                <img
                  src={storefrontAgadirImg}
                  alt={storeName}
                  className="w-full h-full min-h-[78px] object-cover"
                />
              </div>

              <div className="min-w-0 flex flex-col justify-center space-y-1 text-[10.5px] text-[#111111]/75 leading-tight">
                <p className="text-[12px] font-black text-[#0A439C] truncate">{storeName}</p>
                <p className="flex items-start gap-1">
                  <MapPin className="w-3 h-3 text-[#44739D] shrink-0 mt-0.5" />
                  <span className="truncate">{storeAddress}</span>
                </p>
                <p className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#44739D] shrink-0" />
                  <span className="truncate">{storeHours}</span>
                </p>
                <p className="flex items-center gap-1 font-mono">
                  <Phone className="w-3 h-3 text-[#44739D] shrink-0" />
                  <a href={`tel:${storePhone.replace(/\s+/g, '')}`} className="truncate hover:underline">
                    {storePhone}
                  </a>
                </p>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-bold text-[#0A439C] hover:underline pt-0.5"
                >
                  <span>{t.common.directions}</span>
                  <ChevronRight className={`w-3 h-3 ${isAr ? 'rotate-180' : ''}`} />
                </a>
              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Itinéraire"
                className="col-span-2 sm:col-span-1 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 block h-[110px] sm:h-auto sm:min-h-[78px]"
              >
                <iframe
                  title={storeName}
                  src={DEFAULT_MAP_EMBED_URL}
                  loading="lazy"
                  className="w-full h-full border-0 pointer-events-none"
                />
              </a>
            </div>
          </div>

          {/* 7. Three Exact Full-Width Mockup Buttons */}
          <div className="space-y-2 pt-0.5">
            {/* Yellow / Gold: Demande du produit / طلب المنتوج */}
            <button
              type="button"
              onClick={onGoOrder}
              className="w-full min-h-[54px] rounded-[12px] bg-[linear-gradient(135deg,#FFB300_0%,#FFC107_50%,#FFD54F_100%)] text-[#0A0F1E] px-5 py-3 shadow-[0_10px_26px_rgba(255,179,0,0.38)] hover:brightness-105 hover:-translate-y-[2px] hover:shadow-[0_14px_32px_rgba(255,179,0,0.5)] flex items-center justify-between gap-3 cursor-pointer transition-all duration-200"
            >
              <div className="flex items-center gap-3 text-start">
                <span className="w-10 h-10 rounded-full border-2 border-[#0A0F1E]/75 text-[#0A0F1E] inline-flex items-center justify-center shrink-0">
                  <ShoppingCart className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-[15.5px] font-bold leading-tight">{t.verify.requestProductFr}</p>
                  <p className="text-[14px] font-bold font-ar leading-tight mt-0.5">{t.verify.requestProductAr}</p>
                </div>
              </div>
              <ChevronRight className={`w-5 h-5 text-[#0A0F1E] shrink-0 ${isAr ? 'rotate-180' : ''}`} />
            </button>

            {/* Green: Discuter sur WhatsApp */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[54px] rounded-[12px] bg-[#25D366] hover:bg-[#1FB858] text-white px-5 py-3 shadow-[0_8px_22px_rgba(37,211,102,0.32)] hover:-translate-y-[2px] flex items-center justify-between gap-3 transition-all duration-200"
            >
              <div className="flex items-center gap-3 text-start">
                <span className="w-10 h-10 rounded-full border-2 border-white/85 inline-flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-[14.5px] font-black leading-tight">{t.verify.chatWhatsApp}</p>
                  <p className="text-[10.5px] text-white/95 leading-tight mt-0.5">
                    {t.verify.quickReply}
                  </p>
                </div>
              </div>
              <ChevronRight className={`w-5 h-5 text-white shrink-0 ${isAr ? 'rotate-180' : ''}`} />
            </a>

            {/* Royal Blue → Statement Blue: Visit Official Website / الموقع الرسمي */}
            <button
              type="button"
              onClick={onVisitWebsite}
              className="w-full rounded-xl bg-white hover:bg-[#F2F6FA] border-2 border-[#0A439C] text-[#0A439C] px-4 py-2.5 shadow-[0_6px_16px_rgba(68,115,157,0.12)] flex items-center justify-between gap-3 cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3 text-start">
                <span className="w-10 h-10 rounded-full border-2 border-[#0A439C]/35 bg-[#F2F6FA] inline-flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-[14.5px] font-black leading-tight">{t.common.officialWebsite}</p>
                  <p className="text-[14px] font-black font-ar leading-tight mt-0.5">الموقع الرسمي</p>
                </div>
              </div>
              <ChevronRight className={`w-5 h-5 text-[#0A439C] shrink-0 ${isAr ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* 8. Bottom Authenticity Footer Card */}
          <div className="rounded-2xl bg-white border border-[#44739D]/20 px-3.5 py-3 flex flex-wrap items-center justify-between gap-2.5 shadow-[0_4px_16px_rgba(68,115,157,0.06)]">
            <div className="flex items-start gap-2 min-w-0">
              <ShieldCheck className="w-5 h-5 text-[#0A439C] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-[11px] font-extrabold text-[#0A439C] leading-tight">
                  {t.verify.authenticityTitle}
                </p>
                <p className="text-[9.5px] text-slate-500 leading-snug mt-0.5">
                  {status.state === 'authentic' ? (
                    <>
                      {t.verify.registeredMsg}{' '}
                      <a href={waUrl} target="_blank" rel="noopener noreferrer" className="underline text-slate-700 font-semibold">
                        {t.verify.reportIt}
                      </a>
                    </>
                  ) : (
                    <>
                      {t.verify.awaitingFooterMsg}{' '}
                      <a href={waUrl} target="_blank" rel="noopener noreferrer" className="underline text-slate-700 font-semibold">
                        {t.verify.reportIt}
                      </a>
                    </>
                  )}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyCode}
              title={t.verify.copyCodeTitle}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#f3f4f6] hover:bg-[#e5e7eb] text-[10px] font-mono font-bold text-slate-800 cursor-pointer shrink-0 transition-colors whitespace-nowrap"
            >
              <Copy className="w-3 h-3 text-slate-500 shrink-0" />
              <span>{copied ? t.common.copied : `${t.verify.codePrefix} ${cleanCode || '—'}`}</span>
            </button>
          </div>
        </div>
    </div>
  );
};
