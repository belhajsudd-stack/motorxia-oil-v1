import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Globe,
  MessageCircle,
  Truck,
} from 'lucide-react';
import { Language, STORE_INFO, ShopProduct, buildWhatsAppUrl } from '../data/motorxiaData';
import { getTranslations, isRtlLanguage } from '../i18n/translations';

interface HeroSliderProps {
  lang: Language;
  products: ShopProduct[];
  onViewProduct: (product: ShopProduct) => void;
  onGoCatalog: () => void;
}

interface SlideItem {
  id: string;
  productId: string;
  badgeFr: string;
  badgeAr: string;
  titleMain: string;
  subtitleFr: string;
  subtitleAr: string;
  descFr: string;
  descAr: string;
  featuresFr: string[];
  featuresAr: string[];
  promoFr: string;
  promoAr: string;
  imageSrc: string;
}

const SLIDES: SlideItem[] = [
  {
    id: 'sae40',
    productId: 'sae40',
    badgeFr: 'BEST SELLER',
    badgeAr: 'الأكثر مبيعاً',
    titleMain: 'SAE 40',
    subtitleFr: 'HD40 · CH-4/SJ',
    subtitleAr: 'HD40 · CH-4/SJ',
    descFr: 'Protection maximum pour moteur essence et diesel.',
    descAr: 'حماية قصوى لمحركات البنزين والديزل.',
    featuresFr: ['Anti-usure renforcée', 'Pour climat chaud Maroc', '1L · 1.8L · 4L · 5L · 200L'],
    featuresAr: ['حماية معززة ضد التآكل', 'مناسب للأجواء الحارة في المغرب', '1L · 1.8L · 4L · 5L · 200L'],
    promoFr: 'PLUS DEMANDÉ',
    promoAr: 'الأكثر طلباً',
    imageSrc: '/assets/motorxia/sae40-cutout.png',
  },
  {
    id: '10w40',
    productId: '10w40',
    badgeFr: 'TOUTE SAISON',
    badgeAr: 'لجميع الفصول',
    titleMain: '10W40',
    subtitleFr: 'API SN/CF · ACEA C3',
    subtitleAr: 'API SN/CF · ACEA C3',
    descFr: 'Démarrage facile à froid et économie carburant.',
    descAr: 'تشغيل سهل في البرد واقتصاد في استهلاك الوقود.',
    featuresFr: ['Démarrage à froid', 'Économie carburant', '1L · 1.8L · 4L · 5L · 200L'],
    featuresAr: ['تشغيل فوري في الأجواء الباردة', 'اقتصاد في استهلاك الوقود', '1L · 1.8L · 4L · 5L · 200L'],
    promoFr: 'POPULAIRE',
    promoAr: 'شائع ومميز',
    imageSrc: '/assets/motorxia/10w40-cutout.png',
  },
  {
    id: '20w50',
    productId: '20w50',
    badgeFr: 'LE PLUS DEMANDÉ',
    badgeAr: 'الأكثر طلباً',
    titleMain: '20W50',
    subtitleFr: 'MINERAL · CH-4/SJ',
    subtitleAr: 'MINERAL · CH-4/SJ',
    descFr: 'Performance haute température, idéal longs trajets.',
    descAr: 'أداء عالٍ في الحرارة ومثالي للمسافات الطويلة.',
    featuresFr: ['Moteurs anciens & taxis', "Ne s'évapore pas", '1L · 1.8L · 4L · 5L · 200L'],
    featuresAr: ['مناسب للمحركات الكلاسيكية والطاكسيات', 'ثبات عالٍ ضد التبخر', '1L · 1.8L · 4L · 5L · 200L'],
    promoFr: 'TOP VENTE',
    promoAr: 'الأكثر مبيعاً',
    imageSrc: '/assets/motorxia/20w50-cutout.png',
  },
];

export const HeroSlider: React.FC<HeroSliderProps> = ({
  lang,
  products,
  onViewProduct,
  onGoCatalog,
}) => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-rotate every 4 seconds as requested
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const active = SLIDES[current];
  const isAr = isRtlLanguage(lang);
  const t = getTranslations(lang);
  const slideCopy = t.hero.slides[active.id as '10w40' | 'sae40' | '20w50'];
  const linkedProduct =
    products.find((p) => p.id === active.productId) ?? products[0];

  const waUrl = buildWhatsAppUrl(
    `Salam ${STORE_INFO.brand}, je souhaite commander MOTORXIA OIL ${active.titleMain}.`
  );

  return (
    <section
      aria-label="MOTORXIA OIL Hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full max-w-full overflow-hidden bg-[linear-gradient(125deg,#E8DCC8_0%,#E8DCC8_58%,#F5F5DC_100%)] border-b border-[#EADFC8]"
    >
      {/* Subtle studio halo behind the bottle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_54%_68%_at_76%_46%,rgba(255,255,240,0.92)_0%,rgba(245,245,220,0.55)_55%,rgba(232,220,200,0)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[280px] h-[280px] sm:w-[440px] sm:h-[440px] rounded-full bg-[#8A6F4D]/[0.10] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 w-[260px] h-[260px] sm:w-[380px] sm:h-[380px] rounded-full bg-[#F2D8C9]/[0.45] blur-3xl"
      />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-7 sm:pt-16 sm:pb-8 lg:pt-18 lg:pb-10">
        <div
          dir={isAr ? 'rtl' : 'ltr'}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center min-h-0 lg:min-h-[540px]"
        >
          {/* Copy Column (centered on mobile, start-aligned on desktop) */}
          <div
            key={`text-${active.id}`}
            className="lg:col-span-6 w-full text-center lg:text-start animate-hero-text"
          >
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 px-3.5 py-1.5 rounded-full bg-[#F2D8C9] text-[11px] font-bold tracking-[0.12em] uppercase text-[#4A3F35] mb-3.5">
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#8A6F4D]" />
                <span className="text-[#4A3F35]">{slideCopy.badge}</span>
              </span>
              <span aria-hidden="true" className="text-[#8A6F4D]">·</span>
              <span className="text-[#6B5D4F] font-semibold">{active.subtitleFr}</span>
            </div>

            <h1 className="font-display text-[40px] sm:text-[64px] lg:text-[78px] font-black leading-[1.02] tracking-[-0.03em] text-[#4A3F35]">
              {(() => {
                const words = active.titleMain.trim().split(' ');
                if (words.length > 1) {
                  return (
                    <>
                      {words.slice(0, -1).join(' ')}{' '}
                      <span className="text-[#8A6F4D]">{words[words.length - 1]}</span>
                    </>
                  );
                }
                return active.titleMain;
              })()}
            </h1>

            <p className="mt-3.5 text-sm sm:text-lg text-[#6B5D4F] font-normal leading-relaxed max-w-[460px] mx-auto lg:mx-0">
              {slideCopy.desc}
            </p>

            {/* Features */}
            <ul className="mt-5 space-y-2 flex flex-col items-center lg:items-start w-full max-w-full text-[13px] sm:text-sm text-[#4A3F35] font-medium">
              {slideCopy.features.map((feat) => (
                <li key={feat} className="flex items-center justify-center lg:justify-start gap-2.5 text-start max-w-full">
                  <span className="w-5 h-5 rounded-full bg-[#FFFDD0] border border-[#EADFC8] inline-flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-[#8A6F4D]" />
                  </span>
                  <span className="font-tabular">{feat}</span>
                </li>
              ))}
            </ul>

            {/* 3 CTA Buttons */}
            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3 w-full max-w-[340px] sm:max-w-none mx-auto lg:mx-0">
              <button
                type="button"
                onClick={() => linkedProduct && onViewProduct(linkedProduct)}
                className="w-full sm:w-auto h-[48px] px-[28px] py-[14px] rounded-full inline-flex items-center justify-center gap-2 bg-[#4A3F35] hover:bg-[#8A6F4D] text-white text-[16px] leading-none font-bold shadow-[0_10px_26px_rgba(74,63,53,0.22)] hover:-translate-y-[2px] hover:shadow-[0_14px_32px_rgba(138,111,77,0.28)] active:translate-y-0 transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>{t.hero.viewProduct}</span>
                {isAr ? <ArrowLeft className="w-4 h-4 text-white shrink-0" /> : <ArrowRight className="w-4 h-4 text-white shrink-0" />}
              </button>

              <button
                type="button"
                onClick={onGoCatalog}
                className="w-full sm:w-auto h-[48px] px-[28px] py-[14px] rounded-full inline-flex items-center justify-center gap-2 bg-[#FFFDD0] hover:bg-[#FFFFF0] border-[1.5px] border-[#4A3F35] text-[#4A3F35] text-[16px] leading-none font-bold shadow-[0_6px_18px_rgba(74,63,53,0.08)] hover:-translate-y-[2px] active:translate-y-0 transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>{t.hero.ourProducts}</span>
              </button>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto h-[48px] px-[24px] py-[14px] rounded-full inline-flex items-center justify-center gap-2 bg-[#8A6F4D] hover:bg-[#6B5D4F] text-white text-[16px] leading-none font-bold shadow-[0_8px_22px_rgba(138,111,77,0.24)] hover:-translate-y-[2px] active:translate-y-0 transition-all duration-200 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0 text-[#F2D8C9]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Bottle Showcase below copy on mobile, right column on desktop */}
          <div className="lg:col-span-6 relative w-full max-w-full overflow-hidden flex items-center justify-center h-[290px] sm:h-[420px] lg:h-[490px]">
            {/* Subtle spotlight behind the bottle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[230px] h-[230px] sm:w-[410px] sm:h-[410px] rounded-full bg-[radial-gradient(circle,rgba(255,255,240,0.96)_0%,rgba(245,245,220,0.65)_42%,rgba(242,216,201,0.18)_68%,transparent_80%)] blur-md"
            />

            {/* Precision beige ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[216px] h-[216px] sm:w-[376px] sm:h-[376px] rounded-full border-[4px] border-[#FFFFF0] bg-[#FFFDD0]/65 shadow-[0_20px_40px_rgba(74,63,53,0.12)]"
            />

            {/* Orbiting sand ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[246px] h-[246px] sm:w-[420px] sm:h-[420px] rounded-full border border-dashed border-[#8A6F4D]/40 animate-ring-orbit"
            />

            {/* Small Blush/Brown Accent Badge */}
            <span className="absolute top-3 end-2 sm:top-8 sm:end-10 z-20 inline-flex items-center px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#4A3F35] text-[#F2D8C9] text-[9.5px] sm:text-[10px] font-black tracking-[0.14em] uppercase shadow-[0_6px_18px_rgba(74,63,53,0.22)]">
              {slideCopy.promo}
            </span>

            {/* Floating Bottle Cutout */}
            <button
              key={`img-${active.id}`}
              type="button"
              onClick={() => linkedProduct && onViewProduct(linkedProduct)}
              aria-label={`MOTORXIA OIL ${active.titleMain}`}
              className="relative z-10 flex items-center justify-center w-full h-full cursor-pointer animate-bottle-reveal"
            >
              <img
                src={active.imageSrc}
                alt={`MOTORXIA OIL ${active.titleMain}`}
                referrerPolicy="no-referrer"
                className="max-h-[245px] sm:max-h-[390px] lg:max-h-[440px] max-w-[84vw] sm:max-w-full w-auto h-auto object-contain select-none animate-hero-float drop-shadow-[0_24px_32px_rgba(74,63,53,0.20)] brightness-[1.03] contrast-[1.04]"
              />
            </button>
          </div>
        </div>

        {/* Slider Controls: Arrows & Dots */}
        <div className="mt-4 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
            aria-label={t.hero.prevSlide}
            className="w-10 h-10 rounded-full bg-[#FFFFF0] hover:bg-[#FFFDD0] border border-[#EADFC8] hover:border-[#8A6F4D] text-[#4A3F35] hover:text-[#8A6F4D] shadow-sm inline-flex items-center justify-center cursor-pointer transition-all duration-200"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`Slide ${idx + 1}: ${s.titleMain}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === current
                    ? 'w-9 bg-[#4A3F35]'
                    : 'w-2.5 bg-[#8A6F4D]/35 hover:bg-[#8A6F4D]/70'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setCurrent((prev) => (prev + 1) % SLIDES.length)}
            aria-label={t.hero.nextSlide}
            className="w-10 h-10 rounded-full bg-[#FFFFF0] hover:bg-[#FFFDD0] border border-[#EADFC8] hover:border-[#8A6F4D] text-[#4A3F35] hover:text-[#8A6F4D] shadow-sm inline-flex items-center justify-center cursor-pointer transition-all duration-200"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom Trust Line */}
        <div
          dir="ltr"
          className="mt-8 pt-5 border-t border-[#EADFC8] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] font-semibold tracking-[0.06em] text-[#4A3F35]"
        >
          <span className="inline-flex items-center gap-2">
            <Award className="w-4 h-4 text-[#8A6F4D]" />
            <span>API · ACEA · JASO</span>
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-[#8A6F4D]/50">|</span>
          <span className="inline-flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#8A6F4D]" />
            <span>{t.hero.countries}</span>
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-[#8A6F4D]/50">|</span>
          <span className="inline-flex items-center gap-2">
            <Truck className="w-4 h-4 text-[#8A6F4D]" />
            <span>{t.hero.deliveryMorocco}</span>
          </span>
        </div>
      </div>
    </section>
  );
};
