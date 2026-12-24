import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingCart,
} from 'lucide-react';
import {
  Language,
  STORE_INFO,
  ShopProduct,
  buildWhatsAppUrl,
} from '../data/motorxiaData';
import { ProductCard } from './ProductCard';
import { getTranslations, isRtlLanguage } from '../i18n/translations';

interface ProductDetailViewProps {
  product: ShopProduct;
  relatedProducts: ShopProduct[];
  lang: Language;
  onBack: () => void;
  onViewProduct: (product: ShopProduct) => void;
  onAddToCart: (product: ShopProduct, size: string, qty: number) => void;
  onOrderNow: (product: ShopProduct, size: string, qty: number) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  relatedProducts,
  lang,
  onBack,
  onViewProduct,
  onAddToCart,
  onOrderNow,
}) => {
  const isAr = isRtlLanguage(lang);
  const t = getTranslations(lang);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '4L');
  const [quantity, setQuantity] = useState(1);

  const waUrl = buildWhatsAppUrl(
    `Salam ${STORE_INFO.brand},\nبغيت نطلب:\n• Produit: ${product.name}\n• Format: ${selectedSize}\n• Quantité: ${quantity}\n• Code: ${product.barcode}`
  );

  return (
    <div dir={isAr ? 'rtl' : 'ltr'} className="bg-[#F8F9FA] py-10 sm:py-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 h-10 px-4 rounded-[12px] bg-white hover:bg-[#F2F6FA] border-2 border-[#0A439C]/35 hover:border-[#0A439C] text-[14px] font-bold text-[#0A439C] shadow-sm cursor-pointer mb-6 transition-all duration-200 hover:-translate-y-[1px]"
        >
          <ArrowLeft className={`w-4 h-4 shrink-0 ${isAr ? 'rotate-180' : ''}`} />
          <span className={isAr ? 'font-ar' : ''}>
            {isAr ? 'رجوع' : t.common.backToProducts}
          </span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 rounded-[20px] bg-white border border-[#44739D]/20 p-8 flex items-center justify-center min-h-[380px] shadow-[0_8px_30px_rgba(68,115,157,0.08)]">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="max-h-[380px] w-auto object-contain select-none drop-shadow-[0_20px_28px_rgba(68,115,157,0.2)]"
            />
          </div>

          <div className="lg:col-span-6 rounded-[20px] bg-white border border-[#44739D]/20 p-7 sm:p-8 flex flex-col justify-between shadow-[0_8px_30px_rgba(68,115,157,0.08)]">
            <div>
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <span className="text-[10px] font-black uppercase tracking-[0.14em] text-[#44739D]">
                  {product.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t.common.available}</span>
                </span>
              </div>

              <h1 className="mt-3 text-2xl sm:text-3xl font-black text-[#0A439C] leading-tight">
                {product.catalogTitle ?? product.name}
              </h1>
              <p className="mt-1.5 text-xs font-bold text-[#44739D] uppercase tracking-wide">
                {product.subtitle}
              </p>

              <div className="mt-4 inline-block text-lg font-black text-[#0A439C] font-tabular">
                {t.common.priceOnRequest}
              </div>

              <p className="mt-4 text-sm text-[#111111]/80 leading-relaxed">
                {isAr ? product.descriptionAr : product.descriptionFr}
              </p>

              <ul className="mt-5 space-y-2 text-xs text-[#111111]/85">
                {(isAr ? product.bulletsAr : product.bullets).map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#0A439C] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-xl bg-[#F2F6FA] border border-[#44739D]/20 p-4 text-xs text-[#111111]/80 space-y-1.5">
                <p><span className="font-bold text-[#0A439C]">{t.productDetail.performance}:</span> {product.performance}</p>
                <p><span className="font-bold text-[#0A439C]">{t.productDetail.viscosityGrades}:</span> {product.viscosityGrades}</p>
                <p><span className="font-bold text-[#0A439C]">{t.productDetail.code}:</span> <span className="font-mono font-bold text-[#0A439C]">{product.barcode}</span></p>
              </div>

              <div className="mt-5">
                <p className="text-xs font-bold text-[#0A439C] mb-2">
                  {t.productDetail.formats}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-bold cursor-pointer font-tabular border transition-all duration-150 ${
                        selectedSize === sz
                          ? 'bg-[#0A439C] text-white border-[#0A439C]'
                          : 'bg-[#F2F6FA] text-[#44739D] border-[#44739D]/25 hover:border-[#0A439C] hover:text-[#0A439C]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-[#44739D]/15 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-bold text-[#0A439C]">
                  {t.productDetail.quantity}
                </span>
                <div className="inline-flex items-center border border-[#44739D]/25 rounded-xl overflow-hidden bg-[#F2F6FA]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 inline-flex items-center justify-center hover:bg-[#44739D]/15 cursor-pointer text-[#0A439C]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold font-tabular text-[#111111]">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(100, q + 1))}
                    className="w-10 h-10 inline-flex items-center justify-center hover:bg-[#44739D]/15 cursor-pointer text-[#0A439C]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onOrderNow(product, selectedSize, quantity)}
                  className="h-[48px] px-[24px] py-[14px] rounded-[12px] inline-flex items-center justify-center gap-2 bg-[linear-gradient(135deg,#FFB300_0%,#FFC107_50%,#FFD54F_100%)] text-[#0A0F1E] font-bold text-[15px] sm:text-[16px] leading-none cursor-pointer shadow-[0_10px_26px_rgba(255,179,0,0.38)] hover:brightness-105 hover:-translate-y-[2px] hover:shadow-[0_14px_32px_rgba(255,179,0,0.5)] active:translate-y-0 transition-all duration-200 whitespace-nowrap"
                >
                  <span>{t.common.requestQuote}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onAddToCart(product, selectedSize, quantity)}
                  className="h-[48px] px-[24px] py-[14px] rounded-[12px] inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F2F6FA] border-[1.5px] border-[#0A439C] text-[#0A439C] font-bold text-[15px] sm:text-[16px] leading-none cursor-pointer shadow-sm hover:-translate-y-[1px] active:translate-y-0 transition-all duration-200 whitespace-nowrap"
                >
                  <ShoppingCart className="w-4 h-4 shrink-0" />
                  <span>{t.common.added}</span>
                </button>
              </div>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-[48px] px-[24px] py-[14px] rounded-[12px] inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1FB858] text-white font-bold text-[15px] sm:text-[16px] leading-none shadow-[0_8px_22px_rgba(37,211,102,0.3)] hover:-translate-y-[2px] active:translate-y-0 transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{t.common.orderWhatsApp}</span>
              </a>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#44739D]/20">
            <h2 className="text-2xl font-black text-[#0A439C] mb-7">
              {t.productDetail.similarProducts}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  lang={lang}
                  onViewProduct={onViewProduct}
                  onAddToCart={(item, size) => onAddToCart(item, size, 1)}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
