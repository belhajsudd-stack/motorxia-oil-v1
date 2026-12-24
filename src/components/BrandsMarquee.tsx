import React from 'react';
import { brands } from '../data/brands';
import type { Language } from '../data/motorxiaData';
import { isRtlLanguage } from '../i18n/translations';

interface BrandsMarqueeProps {
  lang?: Language;
}

interface BrandSectionCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  tagline: string;
}

const BRAND_SECTION_COPY: Record<Language, BrandSectionCopy> = {
  ar: {
    eyebrow: 'موزع معتمد · تيكيوين، أكادير',
    title: 'العلامة التجارية المعتمدة',
    subtitle: 'نقدم لكم علامتنا التجارية المعتمدة MOTORXIA OIL في زيوت المحركات والهيدروليك.',
    tagline: 'القوة التي تحمي محركك',
  },
  fr: {
    eyebrow: 'Distributeur Agréé · Tikiouine, Agadir',
    title: 'Notre Marque Officielle',
    subtitle: 'Nous distribuons la marque agréée MOTORXIA OIL pour les huiles moteur et fluides hydrauliques.',
    tagline: 'La puissance qui protège votre moteur',
  },
  en: {
    eyebrow: 'Authorized Distributor · Tikiouine, Agadir',
    title: 'Our Official Brand',
    subtitle: 'We supply the authorized MOTORXIA OIL brand for engine oils and hydraulic fluids.',
    tagline: 'The power that protects your engine',
  },
  es: {
    eyebrow: 'Distribuidor Autorizado · Tikiouine, Agadir',
    title: 'Nuestra Marca Oficial',
    subtitle: 'Distribuimos la marca autorizada MOTORXIA OIL en aceites de motor y fluidos hidráulicos.',
    tagline: 'La potencia que protege tu motor',
  },
  de: {
    eyebrow: 'Autorisierter Händler · Tikiouine, Agadir',
    title: 'Unsere Offizielle Marke',
    subtitle: 'Wir vertreiben die autorisierte Marke MOTORXIA OIL für Motorenöle und Hydraulikflüssigkeiten.',
    tagline: 'Die Kraft, die Ihren Motor schützt',
  },
  it: {
    eyebrow: 'Distributore Autorizzato · Tikiouine, Agadir',
    title: 'Il Nostro Marchio Ufficiale',
    subtitle: 'Distribuiamo il marchio autorizzato MOTORXIA OIL per oli motore e fluidi idraulici.',
    tagline: 'La potenza che protegge il tuo motore',
  },
  pt: {
    eyebrow: 'Distribuidor Autorizado · Tikiouine, Agadir',
    title: 'A Nossa Marca Oficial',
    subtitle: 'Distribuímos a marca autorizada MOTORXIA OIL para óleos de motor e fluidos hidráulicos.',
    tagline: 'A potência que protege o seu motor',
  },
  tr: {
    eyebrow: 'Yetkili Distribütör · Tikiouine, Agadir',
    title: 'Resmi Markamız',
    subtitle: 'Motor yağları ve hidrolik sıvılarda yetkili MOTORXIA OIL markasını sunuyoruz.',
    tagline: 'Motorunuzu koruyan güç',
  },
};

export const BrandsMarquee: React.FC<BrandsMarqueeProps> = ({ lang = 'fr' }) => {
  const officialBrand = brands[0] ?? {
    name: 'MOTORXIA OIL',
    logo: '/assets/aistudio/WhatsApp_Image_2026-12-18_at_17.10.00_1d1788c6.jpeg',
  };
  const copy = BRAND_SECTION_COPY[lang] ?? BRAND_SECTION_COPY.fr;
  const isRtl = isRtlLanguage(lang);

  const titleWords = copy.title.trim().split(' ');
  const titleHead = titleWords.length > 1 ? titleWords.slice(0, -1).join(' ') + ' ' : '';
  const titleAccent = titleWords[titleWords.length - 1] ?? copy.title;

  return (
    <section
      id="marques"
      className="py-16 sm:py-20 bg-[#F2F3F5] border-t border-[#8A8D93]/40 text-center"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <p
          className={`text-xs font-bold text-[#F97316] ${
            isRtl ? 'tracking-normal' : 'uppercase tracking-[0.18em]'
          }`}
        >
          {copy.eyebrow}
        </p>

        <h2 className="font-display text-2xl sm:text-[36px] font-black text-[#0F4C81] tracking-tight mt-2">
          {titleHead}
          <span className="text-[#F97316]">{titleAccent}</span>
        </h2>

        <span
          aria-hidden="true"
          className="inline-block w-12 h-1 rounded-full bg-[#F97316] mt-4"
        />

        <p className="text-sm sm:text-[15px] text-[#8A8D93] mt-4 max-w-2xl mx-auto leading-relaxed">
          {copy.subtitle}
        </p>

        <div className="mt-8 sm:mt-10 flex flex-col items-center justify-center">
          <div className="flex items-center justify-center overflow-hidden max-w-[360px] sm:max-w-[440px] w-full">
            <img
              src={officialBrand.logo}
              alt={officialBrand.name}
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain mix-blend-multiply select-none scale-[1.18]"
            />
          </div>
          <p className="mt-2 text-xs sm:text-sm font-semibold text-[#0F4C81]">
            {copy.tagline}
          </p>
        </div>
      </div>
    </section>
  );
};
