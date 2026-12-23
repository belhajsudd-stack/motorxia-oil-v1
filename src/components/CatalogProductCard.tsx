import React, { useState } from 'react';
import { Language, ShopProduct } from '../data/motorxiaData';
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
  const displayMeta = product.catalogMeta ?? product.tagline;
  const badgeText = product.catalogBadge;

  return (
    <article
      dir={isAr ? 'rtl' : 'ltr'}
      className="group flex flex-col rounded-[20px] bg-white border border-[#44739D]/20 hover:border-[#0A439C] overflow-hidden shadow-[0_6px_24px_rgba(68,115,157,0.08)] hover:shadow-[0_14px_34px_rgba(10,67,156,0.12)] transition-all duration-300 hover:-translate-y-1"
    >
      {/* Clean Neutral Studio Image Bay */}
      <button
        type="button"
        onClick={() => onViewProduct(product)}
        aria-label={displayTitle}
        className="relative w-full h-48 sm:h-52 bg-[#F2F6FA] border-b border-[#44739D]/12 flex items-center justify-center p-3 cursor-pointer overflow-hidden"
      >
        {badgeText && (
          <span className="absolute top-3 start-3 z-10 bg-[#FFC107] text-[#111111] text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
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
        <p className="text-[11px] text-[#44739D] leading-snug line-clamp-2 min-h-[30px]">
          {displayMeta}
        </p>

        <button
          type="button"
          onClick={() => onViewProduct(product)}
          className="mt-1.5 text-start cursor-pointer"
        >
          <h3 className="font-display text-[16px] font-extrabold text-[#0A439C] leading-tight group-hover:text-[#08357C] transition-colors">
            {displayTitle}
          </h3>
        </button>

        <p className="mt-1.5 text-[11px] text-[#111111]/70 leading-snug line-clamp-2 min-h-[30px]">
          {product.performance}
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
                    ? 'bg-[#0A439C] text-white border-[#0A439C]'
                    : 'bg-[#F2F6FA] text-[#44739D] border-[#44739D]/25 hover:border-[#0A439C] hover:text-[#0A439C]'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>

        {/* Price Row */}
        <div className="mt-auto pt-4 pb-3.5 flex items-baseline justify-between gap-2">
          <span className="text-sm font-black text-[#0A439C] font-tabular">
            {t.common.priceOnRequest}
          </span>
          <span className="text-[10px] font-semibold text-[#44739D] font-tabular shrink-0">
            {product.viscosity}
          </span>
        </div>

        {/* Equal-Height Dual Action Buttons */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onAddToCart(product, selectedSize)}
            className="h-[44px] px-2.5 rounded-[12px] bg-[linear-gradient(135deg,#FFB300_0%,#FFC107_50%,#FFD54F_100%)] text-[#0A0F1E] text-[12px] leading-none font-bold shadow-[0_8px_20px_rgba(255,179,0,0.34)] hover:brightness-105 hover:-translate-y-[2px] hover:shadow-[0_12px_26px_rgba(255,179,0,0.46)] active:translate-y-0 cursor-pointer transition-all duration-200 whitespace-nowrap"
          >
            {t.common.addToCart}
          </button>

          <button
            type="button"
            onClick={() => onViewProduct(product)}
            className="h-[44px] px-2.5 rounded-[12px] bg-white hover:bg-[#F2F6FA] border-[1.5px] border-[#0A439C] text-[#0A439C] text-[12px] leading-none font-bold hover:-translate-y-[1px] active:translate-y-0 cursor-pointer transition-all duration-200 whitespace-nowrap"
          >
            {t.common.productSheet}
          </button>
        </div>
      </div>
    </article>
  );
};
