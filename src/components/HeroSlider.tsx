import React, { useCallback, useEffect, useRef, useState } from 'react';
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

const CINE_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));

interface DragState {
  isDragging: boolean;
  deltaX: number;
  width: number;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({
  lang,
  products,
  onViewProduct,
  onGoCatalog,
}) => {
  const [slideState, setSlideState] = useState<{
    current: number;
    prev: number;
    dir: 1 | -1;
  }>({ current: 0, prev: SLIDES.length - 1, dir: 1 });
  const [isPaused, setIsPaused] = useState(false);
  const [preloadedMap, setPreloadedMap] = useState<Record<string, boolean>>({
    [SLIDES[0].id]: true,
  });
  const [drag, setDrag] = useState<DragState>({
    isDragging: false,
    deltaX: 0,
    width: 360,
  });

  const sectionRef = useRef<HTMLElement | null>(null);
  const touchRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    startTime: number;
    lastX: number;
    lockedAxis: 'x' | 'y' | null;
    width: number;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    startTime: 0,
    lastX: 0,
    lockedAxis: null,
    width: 360,
  });

  const current = slideState.current;
  const isAr = isRtlLanguage(lang);
  const t = getTranslations(lang);
  const rtlFactor = isAr ? -1 : 1;

  const goToSlide = useCallback((nextIdx: number, explicitDir?: 1 | -1) => {
    setSlideState((state) => {
      const normalized = (nextIdx + SLIDES.length) % SLIDES.length;
      if (normalized === state.current) return state;
      const dir: 1 | -1 = explicitDir ?? (normalized > state.current ? 1 : -1);
      return {
        current: normalized,
        prev: state.current,
        dir,
      };
    });
  }, []);

  // Smart preload + GPU decode of all slide images after initial paint
  useEffect(() => {
    let cancelled = false;
    const decodeSlideImage = (slide: SlideItem) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = slide.imageSrc;
      const markReady = () => {
        if (cancelled) return;
        setPreloadedMap((prev) => (prev[slide.id] ? prev : { ...prev, [slide.id]: true }));
      };
      if (typeof img.decode === 'function') {
        img.decode().then(markReady).catch(markReady);
      } else {
        img.onload = markReady;
        img.onerror = markReady;
      }
    };

    // Decode first image immediately, then remaining slides seamlessly
    decodeSlideImage(SLIDES[0]);
    const idleTimer = window.setTimeout(() => {
      SLIDES.slice(1).forEach(decodeSlideImage);
    }, 120);

    return () => {
      cancelled = true;
      window.clearTimeout(idleTimer);
    };
  }, []);

  // Auto-rotate every 5s (gives 1000ms + staggered animations full breathing room)
  useEffect(() => {
    if (isPaused || drag.isDragging) return;
    const timer = window.setInterval(() => {
      setSlideState((state) => ({
        current: (state.current + 1) % SLIDES.length,
        prev: state.current,
        dir: 1,
      }));
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused, drag.isDragging]);

  // Finger-tracking mobile swipe handlers (passive vertical scroll untouched)
  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    const width = sectionRef.current?.clientWidth || window.innerWidth || 360;
    touchRef.current = {
      active: true,
      startX: touch.clientX,
      startY: touch.clientY,
      startTime: performance.now(),
      lastX: touch.clientX,
      lockedAxis: null,
      width,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    const tr = touchRef.current;
    if (!tr.active || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - tr.startX;
    const dy = touch.clientY - tr.startY;

    if (tr.lockedAxis === null) {
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
        if (Math.abs(dx) > Math.abs(dy) * 1.15) {
          tr.lockedAxis = 'x';
          setIsPaused(true);
        } else {
          tr.lockedAxis = 'y';
          return;
        }
      } else {
        return;
      }
    }

    if (tr.lockedAxis !== 'x') return;
    tr.lastX = touch.clientX;
    setDrag({ isDragging: true, deltaX: dx, width: tr.width });
  };

  const finishSwipe = () => {
    const tr = touchRef.current;
    if (!tr.active) return;

    const dx = tr.lastX - tr.startX;
    const elapsed = Math.max(1, performance.now() - tr.startTime);
    const velocity = Math.abs(dx) / elapsed;
    const threshold = Math.max(48, tr.width * 0.14);

    const wasHorizontal = tr.lockedAxis === 'x';
    tr.active = false;
    tr.lockedAxis = null;

    setDrag({ isDragging: false, deltaX: 0, width: tr.width });
    setIsPaused(false);

    if (!wasHorizontal) return;
    if (Math.abs(dx) >= threshold || (Math.abs(dx) > 24 && velocity > 0.35)) {
      // In LTR: dragging left (dx < 0) advances forward (+1); in RTL: mirrored
      const visualDir: 1 | -1 = dx < 0 ? 1 : -1;
      const slideDir: 1 | -1 = isAr ? (visualDir === 1 ? -1 : 1) : visualDir;
      goToSlide(current + slideDir, slideDir);
    }
  };

  // Compute drag preview target slide & progress
  const dragProgress = drag.isDragging
    ? clamp(Math.abs(drag.deltaX) / Math.max(1, drag.width * 0.65), 0, 1)
    : 0;
  const dragVisualDir: 1 | -1 = drag.deltaX < 0 ? 1 : -1;
  const dragSlideDir: 1 | -1 = isAr ? (dragVisualDir === 1 ? -1 : 1) : dragVisualDir;
  const dragTargetIdx = drag.isDragging
    ? (current + dragSlideDir + SLIDES.length) % SLIDES.length
    : -1;

  // Helper: staggered enter / clean overlapping crossfade exit (GPU transform + opacity ONLY)
  const getStaggerStyle = (
    idx: number,
    delayMs: number,
    enterY = 20,
    isPromo = false
  ): React.CSSProperties => {
    const isActive = idx === current;
    const isDragTarget = drag.isDragging && idx === dragTargetIdx && Math.abs(drag.deltaX) > 2;

    if (drag.isDragging) {
      if (isActive) {
        return {
          opacity: 1 - dragProgress * 0.88,
          transform: `translate3d(${(drag.deltaX * 0.24).toFixed(1)}px, 0, 0)`,
          transition: 'none',
          willChange: 'transform, opacity',
        };
      }
      if (isDragTarget) {
        const entryOffset = (-dragVisualDir * 28 * (1 - dragProgress));
        return {
          opacity: Math.max(0, dragProgress),
          transform: `translate3d(${entryOffset.toFixed(1)}px, 0, 0)`,
          transition: 'none',
          willChange: 'transform, opacity',
        };
      }
      return {
        opacity: 0,
        transform: `translate3d(0, ${enterY}px, 0)`,
        transition: 'none',
        willChange: 'transform, opacity',
      };
    }

    if (isActive) {
      return {
        opacity: 1,
        transform: isPromo
          ? 'translate3d(0, 0, 0) scale(1)'
          : 'translate3d(0, 0, 0)',
        transitionProperty: 'transform, opacity',
        transitionDuration: '1000ms',
        transitionTimingFunction: CINE_EASE,
        transitionDelay: `${delayMs}ms`,
        willChange: 'transform, opacity',
      };
    }

    // Exiting slide overlaps cleanly with the incoming slide (zero blank frame)
    const isPrev = idx === slideState.prev;
    const exitY = isPromo ? -10 : isPrev ? -10 : enterY;
    return {
      opacity: 0,
      transform: isPromo
        ? `translate3d(0, ${exitY}px, 0) scale(0.94)`
        : `translate3d(0, ${exitY}px, 0)`,
      transitionProperty: 'transform, opacity',
      transitionDuration: isPrev ? '720ms' : '0ms',
      transitionTimingFunction: CINE_EASE,
      transitionDelay: '0ms',
      willChange: 'transform, opacity',
    };
  };

  // Helper: Bottle image Fade + Scale(0.96 -> 1) + Slide(1000ms) & live finger follow
  const getBottleSlideStyle = (idx: number): React.CSSProperties => {
    const isActive = idx === current;
    const isDragTarget = drag.isDragging && idx === dragTargetIdx && Math.abs(drag.deltaX) > 2;

    if (drag.isDragging) {
      if (isActive) {
        const scale = 1 - dragProgress * 0.04;
        return {
          opacity: 1 - dragProgress * 0.85,
          transform: `translate3d(${(drag.deltaX * 0.55).toFixed(1)}px, 0, 0) scale(${scale.toFixed(4)})`,
          transition: 'none',
          willChange: 'transform, opacity',
        };
      }
      if (isDragTarget) {
        const scale = 0.96 + dragProgress * 0.04;
        const incomingX = -dragVisualDir * 70 * (1 - dragProgress);
        return {
          opacity: Math.max(0, dragProgress),
          transform: `translate3d(${incomingX.toFixed(1)}px, 0, 0) scale(${scale.toFixed(4)})`,
          transition: 'none',
          willChange: 'transform, opacity',
        };
      }
      return {
        opacity: 0,
        transform: `translate3d(${34 * slideState.dir * rtlFactor}px, 0, 0) scale(0.96)`,
        transition: 'none',
        willChange: 'transform, opacity',
      };
    }

    if (isActive) {
      return {
        opacity: 1,
        transform: 'translate3d(0, 0, 0) scale(1)',
        transitionProperty: 'transform, opacity',
        transitionDuration: '1000ms',
        transitionTimingFunction: CINE_EASE,
        transitionDelay: '0ms',
        willChange: 'transform, opacity',
      };
    }

    const isPrev = idx === slideState.prev;
    const offset = isPrev
      ? -34 * slideState.dir * rtlFactor
      : 34 * slideState.dir * rtlFactor;
    return {
      opacity: 0,
      transform: `translate3d(${offset}px, 0, 0) scale(0.96)`,
      transitionProperty: 'transform, opacity',
      transitionDuration: isPrev ? '850ms' : '0ms',
      transitionTimingFunction: CINE_EASE,
      transitionDelay: '0ms',
      willChange: 'transform, opacity',
    };
  };

  const active = SLIDES[current];

  return (
    <section
      ref={sectionRef}
      aria-label="MOTORXIA OIL Hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={finishSwipe}
      onTouchCancel={finishSwipe}
      className="relative w-full max-w-full overflow-hidden bg-[#F5F0E8] border-b border-[#D9D9D9] touch-pan-y select-none sm:select-auto"
    >
      {/* Subtle studio halo behind the bottle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_54%_68%_at_76%_46%,rgba(255,255,240,0.92)_0%,rgba(255,255,255,0.42)_55%,rgba(245,240,232,0)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[280px] h-[280px] sm:w-[440px] sm:h-[440px] rounded-full bg-[#C9A86A]/[0.12] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 w-[260px] h-[260px] sm:w-[380px] sm:h-[380px] rounded-full bg-[#FFFFFF]/[0.45] blur-3xl"
      />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-7 sm:pt-16 sm:pb-8 lg:pt-18 lg:pb-10">
        <div
          dir={isAr ? 'rtl' : 'ltr'}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center min-h-[670px] sm:min-h-[760px] lg:min-h-[540px]"
        >
          {/* Copy Column — All slides stacked in one CSS Grid cell to lock height 100% */}
          <div className="lg:col-span-6 w-full grid items-center min-h-[350px] sm:min-h-[340px] lg:min-h-[420px]">
            {SLIDES.map((slide, idx) => {
              const isActive = idx === current;
              const isPrev = idx === slideState.prev;
              const isDragTarget = drag.isDragging && idx === dragTargetIdx;
              const slideCopy =
                t.hero.slides[slide.id as '10w40' | 'sae40' | '20w50'];
              const linkedProduct =
                products.find((p) => p.id === slide.productId) ?? products[0];
              const slideWaUrl = buildWhatsAppUrl(
                `Salam ${STORE_INFO.brand}, je souhaite commander MOTORXIA OIL ${slide.titleMain}.`
              );

              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`col-start-1 row-start-1 w-full text-center lg:text-start ${
                    isActive
                      ? 'z-20 pointer-events-auto'
                      : isPrev || isDragTarget
                      ? 'z-10 pointer-events-none'
                      : 'z-0 pointer-events-none'
                  }`}
                >
                  {/* 1. Badge — delay 0ms */}
                  <div
                    style={getStaggerStyle(idx, 0, 12)}
                    className={`inline-flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#D9D9D9] text-[11px] font-bold tracking-[0.12em] uppercase text-[#4A3F35] mb-3.5 shadow-sm ${
                      drag.isDragging ? 'hero-cine-dragging' : ''
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-[#C9A86A]"
                      />
                      <span className="text-[#111111]">{slideCopy.badge}</span>
                    </span>
                    <span aria-hidden="true" className="text-[#C9A86A]">
                      ·
                    </span>
                    <span className="text-[#8A7A6B] font-semibold">
                      {slide.subtitleFr}
                    </span>
                  </div>

                  {/* 2. Title — delay 100ms, Fade Up 20px -> 0 */}
                  <div style={getStaggerStyle(idx, 100, 20)}>
                    {isActive ? (
                      <h1 className="font-display text-[40px] sm:text-[64px] lg:text-[78px] font-black leading-[1.02] tracking-[-0.03em] text-[#4A3F35]">
                        {(() => {
                          const words = slide.titleMain.trim().split(' ');
                          if (words.length > 1) {
                            return (
                              <>
                                {words.slice(0, -1).join(' ')}{' '}
                                <span className="text-[#C9A86A]">
                                  {words[words.length - 1]}
                                </span>
                              </>
                            );
                          }
                          return slide.titleMain;
                        })()}
                      </h1>
                    ) : (
                      <p
                        aria-hidden="true"
                        className="font-display text-[40px] sm:text-[64px] lg:text-[78px] font-black leading-[1.02] tracking-[-0.03em] text-[#4A3F35]"
                      >
                        {slide.titleMain}
                      </p>
                    )}
                  </div>

                  {/* 3. Description — delay 200ms */}
                  <p
                    style={getStaggerStyle(idx, 200, 16)}
                    className="mt-3.5 text-sm sm:text-lg text-[#8A7A6B] font-normal leading-relaxed max-w-[460px] mx-auto lg:mx-0"
                  >
                    {slideCopy.desc}
                  </p>

                  {/* 4. Three features — delay 300ms, one by one */}
                  <ul className="mt-5 space-y-2 flex flex-col items-center lg:items-start w-full max-w-full text-[13px] sm:text-sm text-[#4A3F35] font-medium">
                    {slideCopy.features.map((feat, featIdx) => (
                      <li
                        key={feat}
                        style={getStaggerStyle(idx, 300 + featIdx * 70, 14)}
                        className="flex items-center justify-center lg:justify-start gap-2.5 text-start max-w-full"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#FFFFFF] border border-[#C9A86A] inline-flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 text-[#C9A86A]" />
                        </span>
                        <span className="font-tabular">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* 5. 3 CTA Buttons — delay 400ms */}
                  <div
                    style={getStaggerStyle(idx, 400, 16)}
                    className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3 w-full max-w-[340px] sm:max-w-none mx-auto lg:mx-0"
                  >
                    <button
                      type="button"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => linkedProduct && onViewProduct(linkedProduct)}
                      className="w-full sm:w-auto h-[48px] px-[28px] py-[14px] rounded-full inline-flex items-center justify-center gap-2 bg-[#4A3F35] hover:bg-[#A67C52] text-white text-[16px] leading-none font-bold shadow-[0_10px_26px_rgba(74,63,53,0.22)] hover:-translate-y-[2px] hover:shadow-[0_14px_32px_rgba(166,124,82,0.32)] active:translate-y-0 transition-all duration-200 cursor-pointer whitespace-nowrap"
                    >
                      <span>{t.hero.viewProduct}</span>
                      {isAr ? (
                        <ArrowLeft className="w-4 h-4 text-[#C9A86A] shrink-0" />
                      ) : (
                        <ArrowRight className="w-4 h-4 text-[#C9A86A] shrink-0" />
                      )}
                    </button>

                    <button
                      type="button"
                      tabIndex={isActive ? 0 : -1}
                      onClick={onGoCatalog}
                      className="w-full sm:w-auto h-[48px] px-[28px] py-[14px] rounded-full inline-flex items-center justify-center gap-2 bg-[#FFFFFF] hover:bg-[#E8DCC8] text-[#4A3F35] border border-[#D9D9D9] text-[16px] leading-none font-bold shadow-[0_6px_18px_rgba(74,63,53,0.08)] hover:-translate-y-[2px] active:translate-y-0 transition-all duration-200 cursor-pointer whitespace-nowrap"
                    >
                      <span>{t.hero.ourProducts}</span>
                    </button>

                    <a
                      href={slideWaUrl}
                      tabIndex={isActive ? 0 : -1}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto h-[48px] px-[24px] py-[14px] rounded-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE57] text-white text-[16px] leading-none font-bold shadow-[0_8px_22px_rgba(37,211,102,0.28)] hover:-translate-y-[2px] active:translate-y-0 transition-all duration-200 whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0 text-white" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottle Showcase — Fixed height with all bottles preloaded & stacked */}
          <div className="lg:col-span-6 relative w-full max-w-full overflow-hidden flex items-center justify-center h-[290px] sm:h-[420px] lg:h-[490px]">
            {/* Subtle spotlight behind the bottle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[230px] h-[230px] sm:w-[410px] sm:h-[410px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(255,255,240,0.72)_45%,rgba(201,168,106,0.16)_68%,transparent_80%)] blur-md"
            />

            {/* Precision ivory ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[216px] h-[216px] sm:w-[376px] sm:h-[376px] rounded-full border-[4px] border-[#FFFFFF] bg-[#FFFFF0]/75 shadow-[0_20px_40px_rgba(74,63,53,0.12)]"
            />

            {/* Orbiting champagne gold ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[246px] h-[246px] sm:w-[420px] sm:h-[420px] rounded-full border border-dashed border-[#C9A86A]/65 animate-ring-orbit"
            />

            {/* 6. Promo Badge (TOP VENTE) — delay 500ms + soft Pulse when active */}
            {SLIDES.map((slide, idx) => {
              const isActive = idx === current;
              const slideCopy =
                t.hero.slides[slide.id as '10w40' | 'sae40' | '20w50'];
              return (
                <div
                  key={`badge-${slide.id}`}
                  aria-hidden={!isActive}
                  style={getStaggerStyle(idx, 500, 12, true)}
                  className={`absolute top-3 end-2 sm:top-8 sm:end-10 pointer-events-none ${
                    isActive ? 'z-20' : 'z-10'
                  }`}
                >
                  <span
                    className={`inline-flex items-center px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#2B2B2B] text-[#C9A86A] text-[9.5px] sm:text-[10px] font-black tracking-[0.14em] uppercase shadow-[0_6px_18px_rgba(17,17,17,0.22)] ${
                      isActive && !drag.isDragging ? 'hero-cine-badge-pulse' : ''
                    }`}
                  >
                    {slideCopy.promo}
                  </span>
                </div>
              );
            })}

            {/* Stacked Floating Bottle Cutouts (GPU transform + opacity only, true crossfade) */}
            {SLIDES.map((slide, idx) => {
              const isActive = idx === current;
              const isPrev = idx === slideState.prev;
              const isDragTarget = drag.isDragging && idx === dragTargetIdx;
              const linkedProduct =
                products.find((p) => p.id === slide.productId) ?? products[0];
              const isReady = idx === 0 || !!preloadedMap[slide.id];

              return (
                <button
                  key={`img-${slide.id}`}
                  type="button"
                  tabIndex={isActive ? 0 : -1}
                  aria-hidden={!isActive}
                  onClick={() => linkedProduct && onViewProduct(linkedProduct)}
                  aria-label={`MOTORXIA OIL ${slide.titleMain}`}
                  style={getBottleSlideStyle(idx)}
                  className={`absolute inset-0 flex items-center justify-center w-full h-full cursor-pointer ${
                    isActive
                      ? 'z-10 pointer-events-auto'
                      : isPrev || isDragTarget
                      ? 'z-[5] pointer-events-none'
                      : 'z-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={slide.imageSrc}
                    alt={`MOTORXIA OIL ${slide.titleMain}`}
                    loading={isReady ? 'eager' : 'lazy'}
                    decoding="async"
                    fetchPriority={idx === 0 ? 'high' : 'low'}
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className="max-h-[245px] sm:max-h-[390px] lg:max-h-[440px] max-w-[84vw] sm:max-w-full w-auto h-auto object-contain select-none animate-hero-float drop-shadow-[0_24px_32px_rgba(74,63,53,0.20)] brightness-[1.03] contrast-[1.04]"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Slider Controls: Arrows & Dots */}
        <div className="mt-4 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => goToSlide(current - 1, -1)}
            aria-label={t.hero.prevSlide}
            className="w-10 h-10 rounded-full bg-[#4A3F35] hover:bg-[#A67C52] text-white shadow-sm inline-flex items-center justify-center cursor-pointer transition-all duration-200"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`Slide ${idx + 1}: ${s.titleMain}`}
                aria-current={idx === current ? 'true' : undefined}
                className={`h-2 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                  idx === current
                    ? 'w-9 bg-[#4A3F35]'
                    : 'w-2.5 bg-[#C9A86A]/45 hover:bg-[#A67C52]'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goToSlide(current + 1, 1)}
            aria-label={t.hero.nextSlide}
            className="w-10 h-10 rounded-full bg-[#4A3F35] hover:bg-[#A67C52] text-white shadow-sm inline-flex items-center justify-center cursor-pointer transition-all duration-200"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom Trust Line */}
        <div
          dir="ltr"
          className="mt-8 pt-5 border-t border-[#D9D9D9] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] font-semibold tracking-[0.06em] text-[#4A3F35]"
        >
          <span className="inline-flex items-center gap-2">
            <Award className="w-4 h-4 text-[#C9A86A]" />
            <span>API · ACEA · JASO</span>
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-[#C9A86A]/70">
            |
          </span>
          <span className="inline-flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#C9A86A]" />
            <span>{t.hero.countries}</span>
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-[#C9A86A]/70">
            |
          </span>
          <span className="inline-flex items-center gap-2">
            <Truck className="w-4 h-4 text-[#C9A86A]" />
            <span>{t.hero.deliveryMorocco}</span>
          </span>
        </div>
      </div>

      {/* Screen-reader live region announcing active slide */}
      <span className="sr-only" aria-live="polite">
        MOTORXIA OIL {active.titleMain}
      </span>
    </section>
  );
};
