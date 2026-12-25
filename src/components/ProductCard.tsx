import React from 'react';
import { Check, Plus } from 'lucide-react';
import {
  Language,
  ShopProduct,
  getProductBadge,
  getProductBullets,
  getProductSubtitle,
  getProductTagline,
} from '../data/motorxiaData';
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
  const bullets = getProductBullets(product, lang).slice(0, 4);
  const tagline = getProductTagline(product, lang);
  const promoLabel = product.promoTag
    ? t.extra.promoTags[product.promoTag] ?? product.promoTag
    : null;
  const defaultSize = product.sizes[0] ?? '4L';

  return (
    <article
      dir={isAr ? 'rtl' : 'ltr'}
      className="group flex flex-col h-full rounded-[20px] bg-[#FFFDD0] border border-[#D9D9D9] hover:border-[#C9A86A] p-5 shadow-[0_6px_24px_rgba(74,63,53,0.06)] hover:shadow-[0_14px_34px_rgba(74,63,53,0.12)] transition-all duration-300 hover:-translate-y-1"
    >
      {/* Top label & viscosity */}
      <div className="flex items-center justify-between gap-2 mb-3 text-[10px] font-bold tracking-[0.14em] uppercase">
        <span className="text-[#C9A86A] truncate">{getProductBadge(product.badge, lang)}</span>
        <span className="text-[#4A3F35] font-tabular shrink-0">{product.viscosity}</span>
      </div>

      {/* Studio Bottle Bay + single small promo badge */}
      <button
        type="button"
        onClick={() => onViewProduct(product)}
        aria-label={product.name}
        className="relative w-full h-48 sm:h-52 rounded-[14px] bg-[#FFFFFF] border border-[#D9D9D9] flex items-center justify-center p-3 cursor-pointer overflow-hidden"
      >
        {promoLabel && (
          <span className="absolute top-2.5 start-2.5 z-10 px-2.5 py-1 rounded-full bg-[#2B2B2B] text-[#C9A86A] text-[9px] font-black uppercase tracking-wider shadow-sm">
            {promoLabel}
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
        <h3 className="font-display text-[16px] font-extrabold text-[#4A3F35] leading-snug group-hover:text-[#A67C52] transition-colors">
          {product.name}
        </h3>
      </button>

      <p className="mt-1 text-[10px] font-bold text-[#C9A86A] tracking-wide uppercase">
        {getProductSubtitle(product.subtitle, lang)}
      </p>

      <p className="mt-1.5 text-xs text-[#8A7A6B] leading-relaxed line-clamp-2 min-h-[36px]">
        {tagline}
      </p>

      {/* 4 Champagne Gold Check Benefits */}
      <ul className="mt-3.5 space-y-1.5 text-[11px] text-[#4A3F35]">
        {bullets.map((line) => (
          <li key={line} className="flex items-start gap-2 leading-snug">
            <Check className="w-3.5 h-3.5 text-[#C9A86A] shrink-0 mt-0.5" />
            <span>{line}</span>
          </li>
        ))}
      </ul>

      {/* Price + Dual Actions */}
      <div className="mt-auto pt-4 border-t border-[#D9D9D9] flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-[#C9A86A] font-tabular">
            {t.common.priceOnRequest}
          </span>
          <span className="text-[10px] font-medium text-[#8A7A6B] font-tabular">
            {product.sizes.slice(0, 4).join(' · ')}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onViewProduct(product)}
            className="h-[44px] px-3 rounded-full inline-flex items-center justify-center bg-[#4A3F35] hover:bg-[#A67C52] text-white text-[13px] leading-none font-bold shadow-[0_8px_20px_rgba(74,63,53,0.18)] hover:-translate-y-[2px] hover:shadow-[0_12px_26px_rgba(166,124,82,0.28)] active:translate-y-0 cursor-pointer transition-all duration-200 whitespace-nowrap"
          >
            {t.common.viewProduct}
          </button>

          <button
            type="button"
            onClick={() => onAddToCart(product, defaultSize)}
            className="h-[44px] px-3 rounded-full inline-flex items-center justify-center gap-1 bg-[#4A3F35] hover:bg-[#A67C52] text-white text-[13px] leading-none font-bold shadow-[0_6px_16px_rgba(74,63,53,0.14)] hover:-translate-y-[1px] active:translate-y-0 cursor-pointer transition-all duration-200 whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5 shrink-0 text-[#C9A86A]" />
            <span>{t.nav.cart}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
