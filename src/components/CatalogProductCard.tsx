import React, { useState } from 'react';
import {
  Language,
  ShopProduct,
  getProductBadge,
  getProductPerformance,
  getProductTagline,
} from '../data/motorxiaData';
import { getTranslations, isRtlLanguage } from '../i18n/translations';

interface CatalogProductCardProps {
  product: ShopProduct;
  lang: Language;
  onViewProduct: (product: ShopProduct) => void;
  onAddToCart: (product: ShopProduct, size: string) => void;
}

export const CatalogProductCard: React.FC<CatalogProductCardProps> = ({
  product,
  lang,
  onViewProduct,
  onAddToCart,
}) => {
  const isAr = isRtlLanguage(lang);
  const t = getTranslations(lang);
  const defaultSize = product.sizes[product.sizes.length - 1] ?? product.sizes[0] ?? '4L';
  const [selectedSize, setSelectedSize] = useState<string>(defaultSize);

  const displayTitle = product.catalogTitle ?? product.name;
  const displayMeta = getProductTagline(product, lang) || product.catalogMeta || product.tagline;
  const badgeText = product.catalogBadge ? getProductBadge(product.catalogBadge, lang) : undefined;

  return (
    <article
      dir={isAr ? 'rtl' : 'ltr'}
      className="group flex flex-col rounded-[20px] bg-[#FFFDD0] border border-[#D9D9D9] hover:border-[#C9A86A] overflow-hidden shadow-[0_6px_24px_rgba(74,63,53,0.06)] hover:shadow-[0_14px_34px_rgba(74,63,53,0.12)] transition-all duration-300 hover:-translate-y-1"
    >
      {/* Clean Neutral Studio Image Bay */}
      <button
        type="button"
        onClick={() => onViewProduct(product)}
        aria-label={displayTitle}
        className="relative w-full h-48 sm:h-52 bg-[#FFFFFF] border-b border-[#D9D9D9] flex items-center justify-center p-3 cursor-pointer overflow-hidden"
      >
        {badgeText && (
          <span className="absolute top-3 start-3 z-10 bg-[#2B2B2B] text-[#C9A86A] text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
            {badgeText}
          </span>
        )}
        <img
          src={product.image}
          alt={displayTitle}
          referrerPolicy="no-referrer"
          className="max-h-full max-w-full w-auto object-contain select-none transition-transform duration-300 group-hover:scale-[1.05]"
        />
      </button>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5">
        <p className="text-[11px] text-[#C9A86A] font-semibold leading-snug line-clamp-2 min-h-[30px]">
          {displayMeta}
        </p>

        <button
          type="button"
          onClick={() => onViewProduct(product)}
          className="mt-1.5 text-start cursor-pointer"
        >
          <h3 className="font-display text-[16px] font-extrabold text-[#4A3F35] leading-tight group-hover:text-[#A67C52] transition-colors">
            {displayTitle}
          </h3>
        </button>

        <p className="mt-1.5 text-[11px] text-[#8A7A6B] leading-snug line-clamp-2 min-h-[30px]">
          {getProductPerformance(product.performance, lang)}
        </p>

        {/* Interactive Size Selector Buttons */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {product.sizes.map((sz) => {
            const isSelected = sz === selectedSize;
            return (
              <button
                key={sz}
                type="button"
                onClick={() => setSelectedSize(sz)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold font-tabular border transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-[#4A3F35] text-white border-[#4A3F35]'
                    : 'bg-[#FFFFFF] text-[#4A3F35] border-[#D9D9D9] hover:border-[#A67C52] hover:bg-[#A67C52] hover:text-white'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>

        {/* Price Row */}
        <div className="mt-auto pt-4 pb-3.5 flex items-baseline justify-between gap-2">
          <span className="text-sm font-black text-[#C9A86A] font-tabular">
            {t.common.priceOnRequest}
          </span>
          <span className="text-[10px] font-semibold text-[#8A7A6B] font-tabular shrink-0">
            {product.viscosity}
          </span>
        </div>

        {/* Equal-Height Dual Action Buttons */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onAddToCart(product, selectedSize)}
            className="h-[44px] px-2.5 rounded-full bg-[#4A3F35] hover:bg-[#A67C52] text-white text-[12px] leading-none font-bold shadow-[0_8px_20px_rgba(74,63,53,0.18)] hover:-translate-y-[2px] hover:shadow-[0_12px_26px_rgba(166,124,82,0.28)] active:translate-y-0 cursor-pointer transition-all duration-200 whitespace-nowrap"
          >
            {t.common.addToCart}
          </button>

          <button
            type="button"
            onClick={() => onViewProduct(product)}
            className="h-[44px] px-2.5 rounded-full bg-[#4A3F35] hover:bg-[#A67C52] text-white text-[12px] leading-none font-bold shadow-[0_6px_16px_rgba(74,63,53,0.14)] hover:-translate-y-[1px] active:translate-y-0 cursor-pointer transition-all duration-200 whitespace-nowrap"
          >
            {t.common.productSheet}
          </button>
        </div>
      </div>
    </article>
  );
};
