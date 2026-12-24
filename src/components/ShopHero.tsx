import React from 'react';
import { ArrowDown, MessageCircle, Truck, ShieldCheck } from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../data/motorxiaData';

interface ShopHeroProps {
  onExploreProducts: () => void;
}

export const ShopHero: React.FC<ShopHeroProps> = ({ onExploreProducts }) => {
  const waUrl = buildWhatsAppUrl(
    `Salam ${STORE_INFO.brand} Marrakech, بغيت نطلب زيت المحرك. شنو العروض المتوفرة دابا؟`
  );

  return (
    <section
      aria-label="STE BELHAJ SUD Marrakech"
      className="relative overflow-hidden bg-[linear-gradient(125deg,#F2F3F5_0%,#F2F3F5_55%,#FFF7ED_100%)] text-[#1A1A1A] border-b border-[#8A8D93]/35"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_54%_68%_at_75%_45%,rgba(255,255,255,0.92)_0%,rgba(255,247,237,0.55)_58%,rgba(242,243,245,0)_100%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Copy Column */}
          <div className="lg:col-span-7 text-center lg:text-start">
            <p className="text-xs sm:text-sm font-semibold text-[#F97316] tracking-wide mb-3">
              Marrakech · Maroc · Paiement à la livraison
            </p>

            <h1 className="font-ar text-[clamp(2rem,4.6vw,3.4rem)] font-extrabold leading-[1.15] text-[#0F4C81] text-balance">
              <span className="block" dir="rtl">
                زيت المحركات <span className="text-[#F97316]">الأصلي</span>
              </span>
              <span className="block font-display text-[clamp(1.5rem,3vw,2.35rem)] font-bold text-[#0F4C81] mt-1.5">
                Livraison Rapide à <span className="text-[#F97316]">Marrakech</span>
              </span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#1A1A1A]/85 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Huiles moteur originales 100% garanties. Commandez en 30 secondes
              et payez à la réception.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={onExploreProducts}
                className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-[#C2410C] text-white font-bold text-[16px] leading-none h-[48px] px-[28px] py-[14px] rounded-[12px] shadow-[0_10px_26px_rgba(249,115,22,0.30)] hover:-translate-y-[2px] hover:shadow-[0_14px_32px_rgba(194,65,12,0.36)] transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>Commander · شوف المنتجات</span>
                <ArrowDown className="w-4 h-4 text-white shrink-0" />
              </button>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0F4C81] hover:bg-[#0B3A63] text-white font-bold text-[16px] leading-none h-[48px] px-[24px] py-[14px] rounded-[12px] shadow-[0_8px_22px_rgba(15,76,129,0.26)] hover:-translate-y-[2px] transition-all duration-200 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0 text-[#F97316]" />
                <span>Commander WhatsApp</span>
              </a>
            </div>

            <div className="mt-7 pt-5 border-t border-[#8A8D93]/35 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-[#1A1A1A]/85">
              <span className="inline-flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#F97316] shrink-0" />
                <span>Marrakech 2 – 4h · Maroc 24 – 48h</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#F97316] shrink-0" />
                <span>Produits 100% Originaux</span>
              </span>
            </div>
          </div>

          {/* Authentic Bottles Showcase */}
          <div className="lg:col-span-5 flex items-end justify-center gap-3 sm:gap-5 pt-2 lg:pt-0">
            <img
              src="/assets/motorxia/catalogue-10w40.png"
              alt="MOTORXIA OIL 10W40 5L"
              referrerPolicy="no-referrer"
              className="w-40 sm:w-52 lg:w-56 h-auto object-contain drop-shadow-[0_24px_28px_rgba(15,76,129,0.18)] select-none"
            />
            <img
              src="/assets/motorxia/catalogue-20w50.png"
              alt="MOTORXIA OIL 20W50 5L"
              referrerPolicy="no-referrer"
              className="w-36 sm:w-44 lg:w-48 h-auto object-contain drop-shadow-[0_24px_28px_rgba(15,76,129,0.18)] select-none -ml-6 sm:-ml-8"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
