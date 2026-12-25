import React, { useEffect, useMemo, useState } from 'react';
import { Package, RotateCcw, ScanBarcode, Search, X } from 'lucide-react';
import {
  CATEGORY_CARDS,
  Language,
  ProductCategory,
  ProductType,
  ShopProduct,
  TYPE_FILTERS,
  VISCOSITY_FILTERS,
} from '../data/motorxiaData';
import { CatalogProductCard } from './CatalogProductCard';
import { getTranslations, isRtlLanguage } from '../i18n/translations';

// =====================================================
// 1. الرابط ديال الموقع 2 (Stebelhajesudd)
// ملي تربط الموقع 2، دير الرابط فـ VITE_PRODUCTS_API_URL
// مثال: https://stebelhajesudd-app.com/api/products
// =====================================================
const SITE2_PRODUCTS_API_URL =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env
    ?.VITE_PRODUCTS_API_URL ?? '';

interface RemoteSite2Product {
  id: string;
  name: string;
  price?: number;
  priceRange?: string;
  viscosity?: string;
  type?: string;
  types?: ProductType[];
  category?: ProductCategory | string;
  image?: string;
  description?: string;
  sizes?: string[];
  barcode?: string;
  performance?: string;
}

function mapRemoteToShopProduct(raw: RemoteSite2Product): ShopProduct {
  const normalizedCategory: ProductCategory =
    raw.category === 'huiles-moteur' ||
    raw.category === 'huiles-boite' ||
    raw.category === 'graisses' ||
    raw.category === 'refroidissement' ||
    raw.category === 'atf'
      ? raw.category
      : 'huiles-moteur';

  const typeList: ProductType[] = Array.isArray(raw.types)
    ? raw.types
    : raw.type === 'Essence' ||
        raw.type === 'Diesel' ||
        raw.type === 'Transmission' ||
        raw.type === 'Graisse'
      ? [raw.type]
      : [];

  return {
    id: String(raw.id),
    name: raw.name,
    catalogTitle: raw.name,
    subtitle: raw.type ?? '',
    tagline: raw.description ?? '',
    catalogMeta: raw.description ?? '',
    badge: raw.viscosity ?? 'MOTORXIA OIL',
    badgeColor: 'navy',
    viscosity: raw.viscosity ?? '',
    viscosityGrades: raw.viscosity ?? '',
    category: normalizedCategory,
    types: typeList,
    performance: raw.performance ?? raw.description ?? '',
    bullets: [],
    bulletsAr: [],
    sizes: Array.isArray(raw.sizes) && raw.sizes.length > 0 ? raw.sizes : ['1L', '4L', '5L'],
    price: 0,
    priceRange: 'Prix sur demande',
    stock: 'Disponible',
    stockCount: 100,
    monthlySales: 0,
    barcode: raw.barcode ?? '',
    image: raw.image ?? '/assets/motorxia/catalogue-10w40.png',
    descriptionFr: raw.description ?? '',
    descriptionAr: raw.description ?? '',
  };
}

const SELECT_TYPES: string[] = [
  'Synthétique',
  'Semi-Synthétique',
  'Minérale',
  'Essence',
  'Diesel',
  'Moto',
  ...TYPE_FILTERS.filter((t) => t !== 'ALL'),
].filter((v, i, arr) => arr.indexOf(v) === i);

interface NosProduitsViewProps {
  lang: Language;
  initialCategory?: ProductCategory | 'ALL';
  onOpenScanner: () => void;
  onViewProduct: (product: ShopProduct) => void;
  onAddToCart: (product: ShopProduct, size: string) => void;
}

export const NosProduitsView: React.FC<NosProduitsViewProps> = ({
  lang,
  initialCategory = 'ALL',
  onOpenScanner,
  onViewProduct,
  onAddToCart,
}) => {
  const isAr = isRtlLanguage(lang);
  const t = getTranslations(lang);
  const [products, setProducts] = useState<ShopProduct[]>([]);
  const [search, setSearch] = useState('');
  const [viscosity, setViscosity] = useState('Tous');
  const [type, setType] = useState('Tous');
  const [category, setCategory] = useState<string>(initialCategory === 'ALL' ? 'Tous' : initialCategory);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);

  useEffect(() => {
    setCategory(initialCategory === 'ALL' ? 'Tous' : initialCategory);
  }, [initialCategory]);

  // =====================================================
  // 2. جلب المنتوجات من الموقع 2 (Stebelhajesudd)
  // دابا خاوي حتى يتضبط VITE_PRODUCTS_API_URL
  // =====================================================
  useEffect(() => {
    let active = true;

    async function loadProducts() {
      setLoading(true);
      setFetchError(false);
      const endpoint = SITE2_PRODUCTS_API_URL || '/api/products';
      try {
        const res = await fetch(endpoint);
        if (!res.ok) throw new Error('fetch_failed');
        const data = (await res.json()) as unknown;
        if (!active) return;

        if (Array.isArray(data) && data.length > 0) {
          const mapped = data
            .filter((item): item is RemoteSite2Product =>
              Boolean(item && typeof item === 'object' && 'id' in item && 'name' in item)
            )
            .map((raw) => {
              if (!SITE2_PRODUCTS_API_URL && 'bullets' in (raw as object)) {
                return raw as unknown as ShopProduct;
              }
              return mapRemoteToShopProduct(raw);
            });
          setProducts(mapped);
        } else {
          setProducts([]);
        }
      } catch {
        if (!active) return;
        setProducts([]);
        setFetchError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadProducts();
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.viscosity.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q);
      const matchVisc = viscosity === 'Tous' || p.viscosity === viscosity;
      const matchType =
        type === 'Tous' ||
        (p.types ?? []).includes(type as ProductType) ||
        p.subtitle.toLowerCase().includes(type.toLowerCase());
      const matchCat = category === 'Tous' || p.category === category;
      return matchSearch && matchVisc && matchType && matchCat;
    });
  }, [products, search, viscosity, type, category]);

  const handleReset = () => {
    setSearch('');
    setViscosity('Tous');
    setType('Tous');
    setCategory('Tous');
  };

  return (
    <section
      dir={isAr ? 'rtl' : 'ltr'}
      className="bg-[#E8DCC8] py-10 sm:py-14 min-h-[75vh]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Page Heading */}
        <div className="mb-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C9A86A] mb-1">
            {t.catalog.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-[38px] font-black text-[#4A3F35] tracking-tight leading-tight">
            {(() => {
              const words = t.catalog.title.trim().split(' ');
              if (words.length > 1) {
                return (
                  <>
                    {words.slice(0, -1).join(' ')}{' '}
                    <span className="text-[#C9A86A]">{words[words.length - 1]}</span>
                  </>
                );
              }
              return t.catalog.title;
            })()}
          </h1>
          <div className="mt-2 h-1 w-16 rounded-full bg-[#C9A86A]" />
          <p className={`mt-2.5 text-sm text-[#8A7A6B] ${isAr ? 'font-ar' : ''}`}>
            {t.catalog.subtitle}
          </p>
        </div>

        {/* Search + Scanner Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#C9A86A] absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.catalog.searchPlaceholder}
              className="w-full h-12 ps-11 pe-9 rounded-full border border-[#D9D9D9] bg-[#FFFFFF] text-xs sm:text-sm text-[#4A3F35] placeholder:text-[#8A7A6B]/70 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#C9A86A] focus:border-[#C9A86A]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label={t.catalog.clearSearch}
                className="absolute top-1/2 -translate-y-1/2 end-3.5 text-[#C9A86A] hover:text-[#4A3F35] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenScanner}
            className="h-12 px-6 rounded-full inline-flex items-center justify-center gap-2 bg-[#4A3F35] hover:bg-[#A67C52] text-white text-xs sm:text-sm font-bold shadow-[0_6px_18px_rgba(74,63,53,0.18)] cursor-pointer transition-all duration-200 whitespace-nowrap"
          >
            <ScanBarcode className="w-4 h-4 text-[#C9A86A] shrink-0" />
            <span>{t.nav.scanner}</span>
          </button>
        </div>

        {/* Filters Row */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <select
            value={viscosity}
            onChange={(e) => setViscosity(e.target.value)}
            aria-label={t.catalog.viscosity}
            className="h-10 rounded-full border border-[#D9D9D9] bg-[#FFFFFF] px-4 text-xs font-semibold text-[#4A3F35] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#C9A86A] cursor-pointer"
          >
            <option value="Tous">{t.catalog.viscosity} ({t.common.all})</option>
            {VISCOSITY_FILTERS.filter((v) => v !== 'ALL').map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            aria-label={t.catalog.type}
            className="h-10 rounded-full border border-[#D9D9D9] bg-[#FFFFFF] px-4 text-xs font-semibold text-[#4A3F35] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#C9A86A] cursor-pointer"
          >
            <option value="Tous">{t.catalog.type} ({t.common.all})</option>
            {SELECT_TYPES.map((tp) => (
              <option key={tp} value={tp}>
                {t.extra.typeLabels[tp] ?? tp}
              </option>
            ))}
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label={t.catalog.category}
            className="h-10 rounded-full border border-[#D9D9D9] bg-[#FFFFFF] px-4 text-xs font-semibold text-[#4A3F35] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#C9A86A] cursor-pointer"
          >
            <option value="Tous">{t.catalog.category} ({t.common.all})</option>
            {CATEGORY_CARDS.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {t.home.categories[cat.id]?.title ?? cat.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleReset}
            className="h-10 rounded-full bg-[#4A3F35] hover:bg-[#A67C52] px-4 text-xs font-bold text-white shadow-sm inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#C9A86A]" />
            <span>{t.common.reset}</span>
          </button>
        </div>

        {/* Products Area — Connected to Site 2 (Stebelhajesudd) */}
        {loading ? (
          <div className="rounded-[20px] border border-[#D9D9D9] bg-[#FFFFFF] py-16 text-center shadow-sm">
            <p className="text-sm font-semibold text-[#4A3F35]">
              {t.catalog.loading}
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-[20px] border border-dashed border-[#C9A86A]/60 bg-[#FFFFFF] px-6 py-16 text-center shadow-[0_6px_22px_rgba(74,63,53,0.06)]">
            <span className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-[#E8DCC8]/55 border border-[#D9D9D9] inline-flex items-center justify-center">
              <Package className="w-7 h-7 text-[#C9A86A]" />
            </span>

            {products.length === 0 ? (
              <>
                <p className={`text-base sm:text-lg font-extrabold text-[#4A3F35] max-w-xl mx-auto ${isAr ? 'font-ar' : ''}`}>
                  {fetchError ? t.verify.site2Error : t.catalog.emptyTitle}
                </p>
                <p className={`mt-2 text-xs sm:text-sm text-[#8A7A6B] max-w-lg mx-auto ${isAr ? 'font-ar' : ''}`}>
                  {t.catalog.emptySub}
                </p>
              </>
            ) : (
              <>
                <p className={`text-base font-bold text-[#4A3F35] ${isAr ? 'font-ar' : ''}`}>
                  {t.catalog.noResults}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-5 h-[48px] px-[28px] py-[14px] rounded-full bg-[#4A3F35] hover:bg-[#A67C52] text-white text-[15px] leading-none font-bold cursor-pointer shadow-[0_10px_26px_rgba(74,63,53,0.20)] hover:-translate-y-[2px] transition-all duration-200"
                >
                  {t.common.reset}
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <CatalogProductCard
                key={product.id}
                product={product}
                lang={lang}
                onViewProduct={onViewProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
