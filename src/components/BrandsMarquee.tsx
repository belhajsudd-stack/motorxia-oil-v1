import React from 'react';
import { brands } from '../data/brands';
import type { Language } from '../data/motorxiaData';

interface BrandsMarqueeProps {
  lang?: Language;
}

export const BrandsMarquee: React.FC<BrandsMarqueeProps> = () => {
  const officialBrand = brands[0] ?? {
    name: 'MOTORXIA OIL',
    logo: '/assets/motorxia/logo-nobg.png',
  };

  return (
    <section id="marques" className="py-16 bg-white text-center">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <p className="text-orange-500 text-sm font-semibold tracking-widest">
          تشكيلتنا المتنوعة
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-black mt-2">
          العلامات التجارية
        </h2>
        <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
          علامتنا التجارية المعتمدة - MOTORXIA OIL
        </p>

        <div className="mt-10 flex justify-center">
          <img
            src={officialBrand.logo}
            alt={officialBrand.name}
            referrerPolicy="no-referrer"
            className="h-28 sm:h-32 md:h-36 w-auto max-w-full object-contain bg-transparent select-none"
          />
        </div>
      </div>
    </section>
  );
};
