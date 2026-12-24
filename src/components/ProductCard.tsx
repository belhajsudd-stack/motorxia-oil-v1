import React from 'react';
import { Check, Plus } from 'lucide-react';
import { Language, ShopProduct } from '../data/motorxiaData';
import { getTranslations, isRtlLanguage } from '../i18n/translations';

interface ProductCardProps {
  product: ShopProduct;
  lang: Language;
  onViewProduct: (product: ShopProduct) => void;
  onAddToCart: (product: ShopProduct, size: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  onViewProduct,
  onAddToCart,
}) => {
  const isAr = isRtlLanguage(lang);
  const t = getTranslations(lang);
  const bullets = (isAr ? product.bulletsAr : product.bullets).slice(0, 4);
  const defaultSize = product.sizes[0] ?? '4L';

  return (
    <article
      dir={isAr ? 'rtl' : 'ltr'}
      className="group flex flex-col h-full rounded-[20px] bg-white border border-[#8A8D93]/60 hover:border-[#F97316] p-5 shadow-[0_6px_24px_rgba(15,76,129,0.06)] hover:shadow-[0_14px_34px_rgba(15,76,129,0.12)] transition-all duration-300 hover:-translate-y-1"
    >
      {/* Top label & viscosity */}
      <div className="flex items-center justify-between gap-2 mb-3 text-[10px] font-bold tracking-[0.14em] uppercase">
        <span className="text-[#F97316] truncate">{product.badge}</span>
        <span className="text-[#0F4C81] font-tabular shrink-0">{product.viscosity}</span>
      </div>

      {/* Studio Bottle Bay + single small promo badge */}
      <button
        type="button"
        onClick={() => onViewProduct(product)}
        aria-label={product.name}
        className="relative w-full h-48 sm:h-52 rounded-[14px] bg-[#FFF7ED] border border-[#8A8D93]/30 flex items-center justify-center p-3 cursor-pointer overflow-hidden"
      >
        {product.promoTag && (
          <span className="absolute top-2.5 start-2.5 z-10 px-2.5 py-1 rounded-full bg-[#F97316] text-white text-[9px] font-black uppercase tracking-wider shadow-sm">
            {product.promoTag}
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="h-full w-auto max-w-full object-contain select-none transition-transform duration-300 group-hover:scale-[1.06]"
        />
      </button>

      {/* Product Name & Norm */}
      <button
        type="button"
        onClick={() => onViewProduct(product)}
        className="mt-4 text-start cursor-pointer"
      >
        <h3 className="font-display text-[16px] font-extrabold text-[#0F4C81] leading-snug group-hover:text-[#F97316] transition-colors">
          {product.name}
        </h3>
      </button>

      <p className="mt-1 text-[10px] font-bold text-[#F97316] tracking-wide uppercase">
        {product.subtitle}
      </p>

      <p className="mt-1.5 text-xs text-[#8A8D93] leading-relaxed line-clamp-2 min-h-[36px]">
        {product.tagline}
      </p>

      {/* 4 Orange Check Benefits */}
      <ul className="mt-3.5 space-y-1.5 text-[11px] text-[#1A1A1A]/85">
        {bullets.map((line) => (
          <li key={line} className="flex items-start gap-2 leading-snug">
            <Check className="w-3.5 h-3.5 text-[#F97316] shrink-0 mt-0.5" />
            <span>{line}</span>
          </li>
        ))}
      </ul>

      {/* Price + Dual Actions */}
      <div className="mt-auto pt-4 border-t border-[#8A8D93]/30 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-[#F97316] font-tabular">
            {t.common.priceOnRequest}
          </span>
          <span className="text-[10px] font-medium text-[#8A8D93] font-tabular">
            {product.sizes.slice(0, 4).join(' · ')}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onViewProduct(product)}
            className="h-[44px] px-3 rounded-[12px] inline-flex items-center justify-center bg-[#F97316] hover:bg-[#C2410C] text-white text-[13px] leading-none font-bold shadow-[0_8px_20px_rgba(249,115,22,0.28)] hover:-translate-y-[2px] hover:shadow-[0_12px_26px_rgba(194,65,12,0.34)] active:translate-y-0 cursor-pointer transition-all duration-200 whitespace-nowrap"
          >
            {t.common.viewProduct}
          </button>

          <button
            type="button"
            onClick={() => onAddToCart(product, defaultSize)}
            className="h-[44px] px-3 rounded-[12px] inline-flex items-center justify-center gap-1 bg-white hover:bg-[#FFF7ED] border-[1.5px] border-[#0F4C81] text-[#0F4C81] text-[13px] leading-none font-bold hover:-translate-y-[1px] active:translate-y-0 cursor-pointer transition-all duration-200 whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5 shrink-0 text-[#F97316]" />
            <span>{t.nav.cart}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
