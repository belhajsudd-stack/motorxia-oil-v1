import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Cog,
  Droplets,
  Factory,
  FlaskConical,
  Gauge,
  Globe,
  Headphones,
  Package,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Truck,
  Wrench,
} from 'lucide-react';
import {
  CATALOG_PRODUCTS,
  CATEGORY_CARDS,
  Language,
  PILLARS,
  ProductCategory,
  SCREENSHOT_PRODUCTS,
  ShopProduct,
  WHY_LEFT,
  WHY_RIGHT,
  getTopSellingProducts,
} from './data/motorxiaData';
import { ShopHeader } from './components/ShopHeader';
import { HeroSlider } from './components/HeroSlider';
import { ProductCard } from './components/ProductCard';
import { NosProduitsView } from './components/NosProduitsView';
import { AboutPageView } from './components/AboutPageView';
import { ContactPageView } from './components/ContactPageView';
import { QualitySystemSection } from './components/QualitySystemSection';
import { ProductDetailView } from './components/ProductDetailView';
import { CartEntry, OrderFormView } from './components/OrderFormView';
import { ShopFooter } from './components/ShopFooter';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { ScannerModal } from './components/ScannerModal';
import { VerifyPageView } from './components/VerifyPageView';
import { BrandsMarquee } from './components/BrandsMarquee';
import { OfflineIndicator } from './components/OfflineIndicator';
import {
  detectInitialLanguage,
  getTranslations,
  isRtlLanguage,
  saveLanguagePreference,
} from './i18n/translations';

type PageView = 'home' | 'catalog' | 'about' | 'faq' | 'contact' | 'product' | 'order';

interface ParsedRoute {
  isVerify: boolean;
  verifyCode: string;
  page: PageView;
  category: ProductCategory | 'ALL';
  productId: string | null;
}

const VALID_CATEGORIES = new Set<ProductCategory>([
  'huiles-moteur',
  'huiles-boite',
  'graisses',
  'refroidissement',
  'atf',
]);

function parseRouteFromLocation(): ParsedRoute {
  if (typeof window === 'undefined') {
    return {
      isVerify: false,
      verifyCode: '',
      page: 'home',
      category: 'ALL',
      productId: null,
    };
  }

  const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(window.location.search);

  if (rawPath === '/verify') {
    return {
      isVerify: true,
      verifyCode: params.get('code') ?? '',
      page: 'home',
      category: 'ALL',
      productId: null,
    };
  }

  if (rawPath === '/products') {
    const rawCat = params.get('category') as ProductCategory | null;
    const category: ProductCategory | 'ALL' =
      rawCat && VALID_CATEGORIES.has(rawCat) ? rawCat : 'ALL';
    return {
      isVerify: false,
      verifyCode: '',
      page: 'catalog',
      category,
      productId: null,
    };
  }

  if (rawPath.startsWith('/products/')) {
    const encodedId = rawPath.slice('/products/'.length);
    let decodedId = encodedId;
    try {
      decodedId = decodeURIComponent(encodedId);
    } catch {
      decodedId = encodedId;
    }
    return {
      isVerify: false,
      verifyCode: '',
      page: decodedId ? 'product' : 'catalog',
      category: 'ALL',
      productId: decodedId || null,
    };
  }

  if (rawPath === '/about') {
    return { isVerify: false, verifyCode: '', page: 'about', category: 'ALL', productId: null };
  }
  if (rawPath === '/faq') {
    return { isVerify: false, verifyCode: '', page: 'faq', category: 'ALL', productId: null };
  }
  if (rawPath === '/contact') {
    return { isVerify: false, verifyCode: '', page: 'contact', category: 'ALL', productId: null };
  }
  if (rawPath === '/order') {
    return { isVerify: false, verifyCode: '', page: 'order', category: 'ALL', productId: null };
  }

  return {
    isVerify: false,
    verifyCode: '',
    page: 'home',
    category: 'ALL',
    productId: null,
  };
}

function buildRouteUrl(route: {
  isVerify?: boolean;
  verifyCode?: string;
  page?: PageView;
  category?: ProductCategory | 'ALL';
  productId?: string | null;
}): string {
  if (route.isVerify) {
    const clean = (route.verifyCode ?? '').trim();
    return clean ? `/verify?code=${encodeURIComponent(clean)}` : '/verify';
  }

  switch (route.page) {
    case 'catalog':
      return route.category && route.category !== 'ALL'
        ? `/products?category=${encodeURIComponent(route.category)}`
        : '/products';
    case 'product':
      return route.productId
        ? `/products/${encodeURIComponent(route.productId)}`
        : '/products';
    case 'about':
      return '/about';
    case 'faq':
      return '/faq';
    case 'contact':
      return '/contact';
    case 'order':
      return '/order';
    case 'home':
    default:
      return '/';
  }
}

// Switch automatically enabled once Site 2 (Stebelhajesudd) is connected
const SITE2_PRODUCTS_CONNECTED = Boolean(
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env
    ?.VITE_PRODUCTS_API_URL
);

const LEFT_ICONS = [Factory, ShieldCheck, Award, Headphones];
const RIGHT_ICONS = [Sparkles, Globe, Truck, FlaskConical];

function renderCategoryIcon(icon: (typeof CATEGORY_CARDS)[number]['icon']) {
  switch (icon) {
    case 'oil':
      return <Droplets className="w-5 h-5 text-[#C9A86A]" />;
    case 'gear':
      return <Wrench className="w-5 h-5 text-[#C9A86A]" />;
    case 'grease':
      return <Cog className="w-5 h-5 text-[#C9A86A]" />;
    case 'coolant':
      return <Snowflake className="w-5 h-5 text-[#C9A86A]" />;
    case 'atf':
      return <Gauge className="w-5 h-5 text-[#C9A86A]" />;
  }
}

export default function App() {
  const initialRoute = useMemo(() => parseRouteFromLocation(), []);
  const [lang, setLang] = useState<Language>(() => detectInitialLanguage());
  const [page, setPage] = useState<PageView>(initialRoute.page);
  const [homeProducts, setHomeProducts] = useState<ShopProduct[]>(SCREENSHOT_PRODUCTS);
  const [catalogProducts] = useState<ShopProduct[]>(CATALOG_PRODUCTS);
  const [selectedProductId, setSelectedProductId] = useState<string>(
    initialRoute.productId ?? SCREENSHOT_PRODUCTS[0].id
  );
  const [cart, setCart] = useState<CartEntry[]>([]);

  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'ALL'>(
    initialRoute.category
  );
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [isVerifyRoute, setIsVerifyRoute] = useState<boolean>(initialRoute.isVerify);
  const [verifyCode, setVerifyCode] = useState<string>(initialRoute.verifyCode);
  const [mobilePopularIdx, setMobilePopularIdx] = useState(0);
  const popularRailRef = useRef<HTMLDivElement | null>(null);

  const isAr = isRtlLanguage(lang);
  const t = getTranslations(lang);

  const handleSelectLang = (next: Language) => {
    setLang(next);
    saveLanguagePreference(next);
  };

  const applyRouteState = (route: ParsedRoute) => {
    setIsVerifyRoute(route.isVerify);
    setVerifyCode(route.verifyCode);
    setPage(route.page);
    if (route.page === 'catalog') {
      setSelectedCategory(route.category);
    }
    if (route.productId) {
      setSelectedProductId(route.productId);
    }
    setScannerOpen(false);
  };

  useEffect(() => {
    // Normalize initial history entry with structured state (safe for WhatsApp/IG/FB WebViews)
    const current = parseRouteFromLocation();
    const currentUrl = window.location.pathname + window.location.search;
    window.history.replaceState({ motorxiaRoute: current }, '', currentUrl);

    const syncRoute = (event: PopStateEvent) => {
      const nextRoute =
        (event.state?.motorxiaRoute as ParsedRoute | undefined) ??
        parseRouteFromLocation();
      applyRouteState(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  const navigateTo = (
    target: {
      isVerify?: boolean;
      verifyCode?: string;
      page?: PageView;
      category?: ProductCategory | 'ALL';
      productId?: string | null;
    },
    options?: { replace?: boolean }
  ) => {
    const nextRoute: ParsedRoute = {
      isVerify: Boolean(target.isVerify),
      verifyCode: (target.verifyCode ?? '').trim(),
      page: target.page ?? 'home',
      category: target.category ?? 'ALL',
      productId: target.productId ?? null,
    };
    const nextUrl = buildRouteUrl(nextRoute);
    const currentUrl = window.location.pathname + window.location.search;

    if (options?.replace) {
      window.history.replaceState({ motorxiaRoute: nextRoute }, '', nextUrl);
    } else if (nextUrl !== currentUrl) {
      window.history.pushState({ motorxiaRoute: nextRoute }, '', nextUrl);
    }

    applyRouteState(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenVerify = (nextCode: string) => {
    navigateTo({ isVerify: true, verifyCode: nextCode.trim() });
  };

  const handleExitVerifyToHome = () => {
    navigateTo({ isVerify: false, verifyCode: '', page: 'home' });
  };

  const handleExitVerifyToOrder = () => {
    navigateTo({ isVerify: false, verifyCode: '', page: 'order' });
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.title = t.extra.metaTitle;
  }, [lang, isAr, t.extra.metaTitle]);

  useEffect(() => {
    let active = true;
    fetch('/api/products')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data) || data.length === 0) return;
        const valid = data.filter(
          (item): item is ShopProduct =>
            Boolean(item && typeof item.id === 'string' && typeof item.name === 'string' && Array.isArray(item.bullets))
        );
        if (valid.length === 12) {
          setHomeProducts(valid);
        }
      })
      .catch(() => {
        // Keep exact fallback products
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(null), 2800);
    return () => window.clearTimeout(t);
  }, [toastMsg]);

  const handleGoHome = () => {
    navigateTo({ page: 'home' });
  };

  const handleGoCatalog = (category: ProductCategory | 'ALL' = 'ALL') => {
    navigateTo({ page: 'catalog', category });
  };

  const handleOpenScanner = () => {
    setScannerOpen(true);
  };

  const handleGoAbout = () => {
    navigateTo({ page: 'about' });
  };

  const handleGoFaq = () => {
    navigateTo({ page: 'faq' });
  };

  const handleGoContact = () => {
    navigateTo({ page: 'contact' });
  };

  const handleGoOrder = () => {
    navigateTo({ page: 'order' });
  };

  const handleViewProduct = (product: ShopProduct) => {
    navigateTo({ page: 'product', productId: product.id });
  };

  const handleBackFromProduct = () => {
    // Always returns cleanly to Nos Produits (/products)
    navigateTo({ page: 'catalog', category: selectedCategory });
  };

  const addItemToCart = (product: ShopProduct, size: string, qty: number) => {
    setCart((prev) => {
      const idx = prev.findIndex((entry) => entry.product.id === product.id && entry.size === size);
      if (idx >= 0) {
        return prev.map((entry, i) =>
          i === idx ? { ...entry, qty: entry.qty + qty } : entry
        );
      }
      return [...prev, { product, size, qty }];
    });
    setToastMsg(`${product.catalogTitle ?? product.name} (${size}) ${t.nav.addedToCart}`);
  };

  const handleRequestQuote = (product: ShopProduct) => {
    const defaultSize = product.sizes[0] || '4L';
    const exists = cart.some((entry) => entry.product.id === product.id);
    if (!exists) {
      addItemToCart(product, defaultSize, 1);
    }
    navigateTo({ page: 'order' });
  };

  const topHomeProducts = useMemo(
    () => getTopSellingProducts(homeProducts, 4),
    [homeProducts]
  );

  const handlePopularScroll = () => {
    const rail = popularRailRef.current;
    if (!rail) return;
    const width = rail.clientWidth;
    if (width <= 0) return;
    const idx = Math.round(Math.abs(rail.scrollLeft) / width);
    setMobilePopularIdx(Math.max(0, Math.min(topHomeProducts.length - 1, idx)));
  };

  const scrollToPopularSlide = (idx: number) => {
    const rail = popularRailRef.current;
    if (!rail) return;
    const target = rail.children[idx] as HTMLElement | undefined;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      setMobilePopularIdx(idx);
    }
  };

  const handleOrderNow = (product: ShopProduct, size: string, qty: number) => {
    addItemToCart(product, size, qty);
    navigateTo({ page: 'order' });
  };

  const handleUpdateCartQty = (idx: number, nextQty: number) => {
    setCart((prev) =>
      prev.map((entry, i) => (i === idx ? { ...entry, qty: Math.max(1, nextQty) } : entry))
    );
  };

  const handleRemoveCartItem = (idx: number) => {
    setCart((prev) => prev.filter((_, i) => i !== idx));
  };

  const totalCartItems = cart.reduce((sum, entry) => sum + entry.qty, 0);

  const selectedProduct =
    catalogProducts.find((p) => p.id === selectedProductId) ??
    homeProducts.find((p) => p.id === selectedProductId) ??
    homeProducts[0];

  const relatedProducts = useMemo(() => {
    const sameCategory = homeProducts.filter(
      (p) => p.id !== selectedProduct.id && p.category === selectedProduct.category
    );
    const others = homeProducts.filter(
      (p) => p.id !== selectedProduct.id && p.category !== selectedProduct.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [homeProducts, selectedProduct]);

  if (isVerifyRoute) {
    return (
      <>
        <VerifyPageView
          code={verifyCode}
          lang={lang}
          onSelectLang={handleSelectLang}
          onVisitWebsite={handleExitVerifyToHome}
          onGoOrder={handleExitVerifyToOrder}
          onRescan={() => {
            navigateTo({ isVerify: true, verifyCode: '' }, { replace: true });
            setScannerOpen(true);
          }}
          onVerifyCode={handleOpenVerify}
        />
        <ScannerModal
          open={scannerOpen}
          lang={lang}
          onClose={() => setScannerOpen(false)}
          onGoOrder={handleExitVerifyToOrder}
          onGoCatalog={() => handleGoCatalog('ALL')}
          onOpenVerify={handleOpenVerify}
        />
        <FloatingWhatsAppButton lang={lang} />
      </>
    );
  }

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-[#FFFFF0] text-[#4A3F35]">
      <ShopHeader
        lang={lang}
        activePage={page}
        cartCount={totalCartItems}
        onSelectLang={handleSelectLang}
        onGoHome={handleGoHome}
        onGoCatalog={() => handleGoCatalog('ALL')}
        onOpenScanner={handleOpenScanner}
        onGoAbout={handleGoAbout}
        onGoFaq={handleGoFaq}
        onGoContact={handleGoContact}
        onGoOrder={handleGoOrder}
      />

      {/* Clean inline toast */}
      {toastMsg && (
        <div
          role="status"
          className="fixed inset-x-4 bottom-24 sm:inset-x-auto sm:bottom-24 sm:right-5 z-50 flex items-center justify-between gap-3 rounded-[14px] bg-[#FFFFFF] text-[#4A3F35] px-4 py-3 shadow-[0_14px_38px_rgba(74,63,53,0.16)] border border-[#D9D9D9] text-xs font-semibold"
        >
          <CheckCircle2 className="w-4 h-4 text-[#C9A86A] shrink-0" />
          <span>{toastMsg}</span>
          <button
            type="button"
            onClick={() => {
              setToastMsg(null);
              handleGoOrder();
            }}
            className="text-[#4A3F35] hover:text-[#A67C52] hover:underline whitespace-nowrap cursor-pointer font-bold"
          >
            {t.nav.viewCart}
          </button>
        </div>
      )}

      <main className="flex-1 w-full max-w-full overflow-x-clip">
        {page === 'home' && (
          <>
            {/* 1. 2027 Luxury Hero Slider */}
            <HeroSlider
              lang={lang}
              products={homeProducts}
              onViewProduct={handleViewProduct}
              onGoCatalog={() => handleGoCatalog('ALL')}
            />

            {/* 2. GAMME COMPLÈTE — Ivory */}
            <section
              dir={isAr ? 'rtl' : 'ltr'}
              className="bg-[#FFFFF0] py-16"
            >
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C9A86A] mb-1.5">
                      {t.home.fullRange}
                    </p>
                    <h2 className="font-display text-2xl sm:text-[34px] font-black text-[#4A3F35] tracking-tight">
                      {(() => {
                        const words = t.home.categoriesTitle.trim().split(' ');
                        if (words.length > 1) {
                          return (
                            <>
                              {words.slice(0, -1).join(' ')}{' '}
                              <span className="text-[#C9A86A]">{words[words.length - 1]}</span>
                            </>
                          );
                        }
                        return t.home.categoriesTitle;
                      })()}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleGoCatalog('ALL')}
                    className="h-[44px] px-6 rounded-full bg-[#4A3F35] hover:bg-[#A67C52] text-[14px] leading-none font-bold text-white shadow-sm hover:-translate-y-[1px] cursor-pointer transition-all duration-200 whitespace-nowrap self-start sm:self-end"
                  >
                    {t.common.viewAll}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {CATEGORY_CARDS.map((cat) => {
                    const catCopy = t.home.categories[cat.id];
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleGoCatalog(cat.id)}
                        className="group text-start rounded-[20px] bg-[#FFFFFF] border border-[#D9D9D9] hover:border-[#C9A86A] shadow-[0_4px_18px_rgba(74,63,53,0.06)] hover:shadow-[0_14px_30px_rgba(74,63,53,0.12)] p-5 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col items-start min-h-[146px]"
                      >
                        <span className="w-11 h-11 rounded-xl bg-[#E8DCC8]/55 border border-[#D9D9D9] inline-flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-105">
                          {renderCategoryIcon(cat.icon)}
                        </span>
                        <span className="text-sm font-extrabold text-[#4A3F35] group-hover:text-[#A67C52] transition-colors leading-snug">
                          {catCopy?.title ?? cat.title}
                        </span>
                        <span className="mt-1.5 text-xs text-[#8A7A6B] leading-snug">
                          {catCopy?.desc ?? cat.desc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 3. Nos Viscosités Populaires — Beige */}
            <section dir={isAr ? 'rtl' : 'ltr'} className="bg-[#E8DCC8] py-16 sm:py-20 border-t border-[#D9D9D9]">
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C9A86A] mb-1.5">
                      {t.home.motorOilsLabel}
                    </p>
                    <h2 className="font-display text-2xl sm:text-[36px] font-black text-[#4A3F35] tracking-tight leading-tight">
                      {(() => {
                        const words = t.home.popularTitle.trim().split(' ');
                        if (words.length > 1) {
                          return (
                            <>
                              {words.slice(0, -1).join(' ')}{' '}
                              <span className="text-[#C9A86A]">{words[words.length - 1]}</span>
                            </>
                          );
                        }
                        return t.home.popularTitle;
                      })()}
                    </h2>
                    <p className="mt-2 text-sm text-[#8A7A6B]">
                      {t.home.popularSubtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleGoCatalog('ALL')}
                    className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#4A3F35] hover:text-[#A67C52] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-end"
                  >
                    <span>{t.home.viewAllProducts}</span>
                    {isAr ? <ArrowLeft className="w-4 h-4 text-[#C9A86A]" /> : <ArrowRight className="w-4 h-4 text-[#C9A86A]" />}
                  </button>
                </div>

                {topHomeProducts.length > 0 ? (
                  <>
                    {/* Desktop / Tablet: Clean 4-column showcase (max 4 best sellers) */}
                    <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                      {topHomeProducts.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          lang={lang}
                          onViewProduct={handleViewProduct}
                          onAddToCart={(item, size) => addItemToCart(item, size, 1)}
                        />
                      ))}
                    </div>

                    {/* Mobile: 1 big card horizontal swipe carousel with dots */}
                    <div className="md:hidden">
                      <div
                        ref={popularRailRef}
                        onScroll={handlePopularScroll}
                        className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                      >
                        {topHomeProducts.map((product) => (
                          <div
                            key={product.id}
                            className="w-full shrink-0 snap-center"
                          >
                            <ProductCard
                              product={product}
                              lang={lang}
                              onViewProduct={handleViewProduct}
                              onAddToCart={(item, size) => addItemToCart(item, size, 1)}
                            />
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 flex items-center justify-center gap-2">
                        {topHomeProducts.map((product, idx) => (
                          <button
                            key={product.id}
                            type="button"
                            onClick={() => scrollToPopularSlide(idx)}
                            aria-label={`${idx + 1}: ${product.name}`}
                            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                idx === mobilePopularIdx
                                  ? 'w-7 bg-[#4A3F35]'
                                  : 'w-2 bg-[#C9A86A]/45'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="rounded-[20px] border border-dashed border-[#C9A86A]/60 bg-[#FFFFFF] px-6 py-16 text-center shadow-sm">
                      <span className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-[#E8DCC8]/55 border border-[#D9D9D9] shadow-sm inline-flex items-center justify-center">
                        <Package className="w-7 h-7 text-[#C9A86A]" />
                      </span>
                      <p className={`text-base sm:text-lg font-extrabold text-[#4A3F35] max-w-xl mx-auto ${isAr ? 'font-ar' : ''}`}>
                        {t.home.popularEmptyTitle}
                      </p>
                      <p className={`mt-2 text-xs sm:text-sm text-[#8A7A6B] max-w-lg mx-auto ${isAr ? 'font-ar' : ''}`}>
                        {t.home.popularEmptySub}
                      </p>
                    </div>
                  )}
                </div>
              </section>

              {/* 4. Qualité — 4-step quality control */}
              <QualitySystemSection lang={lang} />

              {/* 5. Pourquoi MOTORXIA OIL — Beige background + White cards */}
              <section
                id="pourquoi"
                dir={isAr ? 'rtl' : 'ltr'}
                className="bg-[#E8DCC8] py-16 sm:py-20 border-t border-[#D9D9D9]"
              >
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C9A86A] mb-1.5">
                        {t.home.industrialStandards}
                      </p>
                      <h2 className="font-display text-2xl sm:text-[36px] font-black text-[#4A3F35] tracking-tight">
                        {(() => {
                          const words = t.home.whyTitle.trim().split(' ');
                          if (words.length > 1) {
                            return (
                              <>
                                {words.slice(0, -1).join(' ')}{' '}
                                <span className="text-[#C9A86A]">{words[words.length - 1]}</span>
                              </>
                            );
                          }
                          return t.home.whyTitle;
                        })()}
                      </h2>
                    </div>

                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C9A86A] whitespace-nowrap self-start sm:self-end">
                      API · OEM · ACEA · JASO
                    </span>
                  </div>

                  <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-x-10">
                    <div
                      aria-hidden="true"
                      className="hidden md:block absolute left-1/2 top-2 bottom-2 w-px bg-[#D9D9D9] -translate-x-1/2"
                    />

                    {(() => {
                      const leftTexts =
                        t.home.whyLeft.length > 0
                          ? t.home.whyLeft
                          : WHY_LEFT.map((i) => i.text);
                      const rightTexts =
                        t.home.whyRight.length > 0
                          ? t.home.whyRight
                          : WHY_RIGHT.map((i) => i.text);
                      const allWhy = [
                        ...leftTexts.map((text, idx) => ({
                          key: `wl-${idx}`,
                          text,
                          Icon: LEFT_ICONS[idx % LEFT_ICONS.length],
                        })),
                        ...rightTexts.map((text, idx) => ({
                          key: `wr-${idx}`,
                          text,
                          Icon: RIGHT_ICONS[idx % RIGHT_ICONS.length],
                        })),
                      ];
                      const mid = Math.ceil(allWhy.length / 2);
                      const col1 = allWhy.slice(0, mid);
                      const col2 = allWhy.slice(mid);

                      return (
                        <>
                          <div className="space-y-3.5">
                            {col1.map(({ key, text, Icon }) => (
                              <div
                                key={key}
                                className="flex items-center justify-between gap-4 rounded-[16px] bg-[#FFFFFF] border border-[#D9D9D9] shadow-[0_4px_16px_rgba(74,63,53,0.05)] px-5 py-4"
                              >
                                <p className="text-xs sm:text-[13px] font-semibold text-[#4A3F35] leading-snug">
                                  {text}
                                </p>
                                <span className="w-9 h-9 rounded-full bg-[#E8DCC8]/55 border border-[#D9D9D9] text-[#C9A86A] inline-flex items-center justify-center shrink-0">
                                  <Icon className="w-4 h-4" />
                                </span>
                              </div>
                            ))}
                          </div>

                          <div className="space-y-3.5">
                            {col2.map(({ key, text, Icon }) => (
                              <div
                                key={key}
                                className="flex items-center gap-4 rounded-[16px] bg-[#FFFFFF] border border-[#D9D9D9] shadow-[0_4px_16px_rgba(74,63,53,0.05)] px-5 py-4"
                              >
                                <span className="w-9 h-9 rounded-full bg-[#E8DCC8]/55 border border-[#D9D9D9] text-[#C9A86A] inline-flex items-center justify-center shrink-0">
                                  <Icon className="w-4 h-4" />
                                </span>
                                <p className="text-xs sm:text-[13px] font-semibold text-[#4A3F35] leading-snug">
                                  {text}
                                </p>
                              </div>
                            ))}
                          </div>
                        </>
                      );
                    })()}
                  </div>

                  {/* 4 Pillar Cards */}
                  <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {(t.home.pillars.length === PILLARS.length ? t.home.pillars : PILLARS).map((pillar) => (
                      <div
                        key={pillar.num}
                        className="rounded-[20px] bg-[#FFFFFF] border border-[#D9D9D9] shadow-[0_4px_18px_rgba(74,63,53,0.06)] p-6 flex flex-col justify-start min-h-[140px]"
                      >
                        <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#C9A86A] font-tabular">
                          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#C9A86A]" />
                          {pillar.num}
                        </span>
                        <h3 className="mt-1.5 text-lg font-extrabold text-[#4A3F35]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-xs text-[#8A7A6B] leading-relaxed">
                          {pillar.desc}
                        </p>
                      </div>
                    ))}
                  </div>
              </div>
            </section>

            {/* 6. Nos Marques / العلامات التجارية — Seamless infinite marquee */}
            <BrandsMarquee lang={lang} />
          </>
        )}

        {/* Page 2 — Nos Produits (ready for Site 2 - Stebelhajesudd) */}
        {page === 'catalog' && (
          <>
            <NosProduitsView
              lang={lang}
              initialCategory={selectedCategory}
              onOpenScanner={handleOpenScanner}
              onViewProduct={handleViewProduct}
              onAddToCart={(item, size) => addItemToCart(item, size, 1)}
            />
            <QualitySystemSection lang={lang} />
          </>
        )}

        {page === 'about' && (
          <AboutPageView
            lang={lang}
            onGoCatalog={() => handleGoCatalog('ALL')}
            onGoContact={handleGoContact}
          />
        )}

        {page === 'faq' && <FaqSection lang={lang} />}

        {page === 'contact' && (
          <ContactPageView lang={lang} onGoOrder={handleGoOrder} />
        )}

        {page === 'product' && (
          <ProductDetailView
            key={selectedProduct.id}
            product={selectedProduct}
            relatedProducts={relatedProducts}
            lang={lang}
            onBack={handleBackFromProduct}
            onViewProduct={handleViewProduct}
            onAddToCart={addItemToCart}
            onOrderNow={handleOrderNow}
          />
        )}

        {page === 'order' && (
          <OrderFormView
            lang={lang}
            products={catalogProducts}
            items={cart}
            onUpdateQty={handleUpdateCartQty}
            onRemoveItem={handleRemoveCartItem}
            onClearCart={() => setCart([])}
            onGoCatalog={() => handleGoCatalog('ALL')}
            onBack={handleGoHome}
          />
        )}
      </main>

      <ShopFooter
        lang={lang}
        onGoHome={handleGoHome}
        onGoCatalog={() => handleGoCatalog('ALL')}
        onOpenScanner={handleOpenScanner}
        onGoOrder={handleGoOrder}
      />

      <ScannerModal
        open={scannerOpen}
        lang={lang}
        onClose={() => setScannerOpen(false)}
        onGoOrder={handleGoOrder}
        onGoCatalog={() => handleGoCatalog('ALL')}
        onOpenVerify={handleOpenVerify}
      />

      <OfflineIndicator lang={lang} />
      <FloatingWhatsAppButton lang={lang} />
    </div>
  );
}
