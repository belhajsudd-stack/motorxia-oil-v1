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
      className="relative w-full max-w-full overflow-hidden bg-[linear-gradient(125deg,#FFFFFF_0%,#F8F9FA_34%,#E5EFF7_68%,#BBD2E4_100%)] border-b border-[#44739D]/20"
    >
      {/* Luminous 0942 Blue Lake & white studio halo behind the bottle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_54%_68%_at_76%_46%,rgba(255,255,255,0.92)_0%,rgba(68,115,157,0.18)_55%,rgba(255,255,255,0)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[280px] h-[280px] sm:w-[440px] sm:h-[440px] rounded-full bg-[#44739D]/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 w-[260px] h-[260px] sm:w-[380px] sm:h-[380px] rounded-full bg-[#FFC107]/[0.12] blur-3xl"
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
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-[11px] font-bold tracking-[0.14em] uppercase text-[#44739D] mb-3">
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#FFC107]" />
                <span className="text-[#0A439C]">{slideCopy.badge}</span>
              </span>
              <span aria-hidden="true" className="text-[#44739D]/55">·</span>
              <span className="text-[#44739D] font-semibold">{active.subtitleFr}</span>
            </div>

            <h1 className="font-display text-[40px] sm:text-[64px] lg:text-[78px] font-black leading-[1.02] tracking-[-0.03em] text-[#0A439C]">
              {active.titleMain}
            </h1>

            <p className="mt-3.5 text-sm sm:text-lg text-[#111111]/85 font-normal leading-relaxed max-w-[460px] mx-auto lg:mx-0">
              {slideCopy.desc}
            </p>

            {/* Features */}
            <ul className="mt-5 space-y-2 flex flex-col items-center lg:items-start w-full max-w-full text-[13px] sm:text-sm text-[#111111] font-medium">
              {slideCopy.features.map((feat) => (
                <li key={feat} className="flex items-center justify-center lg:justify-start gap-2.5 text-start max-w-full">
                  <span className="w-5 h-5 rounded-full bg-[#44739D]/12 border border-[#44739D]/35 inline-flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-[#0A439C]" />
                  </span>
                  <span className="font-tabular">{feat}</span>
                </li>
              ))}
            </ul>

            {/* 3 CTA Buttons: stacked column on mobile, inline row on sm+ */}
            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3 w-full max-w-[340px] sm:max-w-none mx-auto lg:mx-0">
              <button
                type="button"
                onClick={() => linkedProduct && onViewProduct(linkedProduct)}
                className="w-full sm:w-auto h-[48px] px-[28px] py-[14px] rounded-[12px] inline-flex items-center justify-center gap-2 bg-[linear-gradient(135deg,#FFB300_0%,#FFC107_50%,#FFD54F_100%)] text-[#0A0F1E] text-[16px] leading-none font-bold shadow-[0_10px_26px_rgba(255,179,0,0.38)] hover:brightness-105 hover:-translate-y-[2px] hover:shadow-[0_14px_32px_rgba(255,179,0,0.5)] active:translate-y-0 transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>{t.hero.viewProduct}</span>
                {isAr ? <ArrowLeft className="w-4 h-4 text-[#0A0F1E] shrink-0" /> : <ArrowRight className="w-4 h-4 text-[#0A0F1E] shrink-0" />}
              </button>

              <button
                type="button"
                onClick={onGoCatalog}
                className="w-full sm:w-auto h-[48px] px-[28px] py-[14px] rounded-[12px] inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F2F6FA] border-[1.5px] border-[#0A439C] text-[#0A439C] text-[16px] leading-none font-bold shadow-[0_6px_18px_rgba(68,115,157,0.12)] hover:-translate-y-[2px] active:translate-y-0 transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>{t.hero.ourProducts}</span>
              </button>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto h-[48px] px-[24px] py-[14px] rounded-[12px] inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1FB858] text-white text-[16px] leading-none font-bold shadow-[0_8px_22px_rgba(37,211,102,0.32)] hover:-translate-y-[2px] active:translate-y-0 transition-all duration-200 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Bottle Showcase below copy on mobile, right column on desktop */}
          <div className="lg:col-span-6 relative w-full max-w-full overflow-hidden flex items-center justify-center h-[290px] sm:h-[420px] lg:h-[490px]">
            {/* Outer warm-gold + white spotlight so the yellow-labeled bidon pops brightly */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[230px] h-[230px] sm:w-[410px] sm:h-[410px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.96)_0%,rgba(255,193,7,0.26)_42%,rgba(68,115,157,0.12)_68%,transparent_80%)] blur-md"
            />

            {/* Precision Blue Lake ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[216px] h-[216px] sm:w-[376px] sm:h-[376px] rounded-full border border-[#44739D]/30 bg-white/85 shadow-[0_18px_50px_rgba(68,115,157,0.14)]"
            />

            {/* Orbiting Blue Lake ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[246px] h-[246px] sm:w-[420px] sm:h-[420px] rounded-full border border-dashed border-[#44739D]/35 animate-ring-orbit"
            />

            {/* Small Gold Accent Badge */}
            <span className="absolute top-3 end-2 sm:top-8 sm:end-10 z-20 inline-flex items-center px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#FFC107] text-[#111111] text-[9.5px] sm:text-[10px] font-black tracking-[0.14em] uppercase shadow-[0_6px_18px_rgba(255,193,7,0.36)]">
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
                className="max-h-[245px] sm:max-h-[390px] lg:max-h-[440px] max-w-[84vw] sm:max-w-full w-auto h-auto object-contain select-none animate-hero-float drop-shadow-[0_24px_32px_rgba(68,115,157,0.28)] brightness-[1.03] contrast-[1.04]"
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
            className="w-10 h-10 rounded-full bg-white hover:bg-[#F2F6FA] border border-[#44739D]/35 hover:border-[#0A439C] text-[#0A439C] shadow-sm inline-flex items-center justify-center cursor-pointer transition-all duration-200"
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
                    ? 'w-9 bg-[#0A439C]'
                    : 'w-2.5 bg-[#44739D]/35 hover:bg-[#44739D]/65'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setCurrent((prev) => (prev + 1) % SLIDES.length)}
            aria-label={t.hero.nextSlide}
            className="w-10 h-10 rounded-full bg-white hover:bg-[#F2F6FA] border border-[#44739D]/35 hover:border-[#0A439C] text-[#0A439C] shadow-sm inline-flex items-center justify-center cursor-pointer transition-all duration-200"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom Trust Line */}
        <div
          dir="ltr"
          className="mt-8 pt-5 border-t border-[#44739D]/20 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] font-semibold tracking-[0.06em] text-[#111111]/80"
        >
          <span className="inline-flex items-center gap-2">
            <Award className="w-4 h-4 text-[#0A439C]" />
            <span>API · ACEA · JASO</span>
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-[#44739D]/45">|</span>
          <span className="inline-flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#0A439C]" />
            <span>{t.hero.countries}</span>
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-[#44739D]/45">|</span>
          <span className="inline-flex items-center gap-2">
            <Truck className="w-4 h-4 text-[#0A439C]" />
            <span>{t.hero.deliveryMorocco}</span>
          </span>
        </div>
      </div>
    </section>
  );
};
