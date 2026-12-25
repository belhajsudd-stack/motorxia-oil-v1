import React from 'react';
import { QrCode, ShieldCheck, Truck, Warehouse } from 'lucide-react';
import type { Language } from '../data/motorxiaData';
import { getTranslations, isRtlLanguage } from '../i18n/translations';

const STEP_META = [
  { num: '01', icon: ShieldCheck },
  { num: '02', norm: 'EAN-13 / QR CODE', icon: QrCode },
  { num: '03', icon: Warehouse },
  { num: '04', icon: Truck },
];

interface QualitySystemSectionProps {
  lang?: Language;
}

export const QualitySystemSection: React.FC<QualitySystemSectionProps> = ({ lang = 'fr' }) => {
  const isAr = isRtlLanguage(lang);
  const t = getTranslations(lang);

  return (
    <section
      id="qualite"
      dir={isAr ? 'rtl' : 'ltr'}
      className="bg-[#FFFFF0] py-16 sm:py-20 border-t border-[#D9D9D9]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Centered Header */}
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block text-[#C9A86A] font-extrabold text-[12px] tracking-[0.18em] uppercase">
            {t.quality.eyebrow}
          </span>

          <h2 className="mt-3 font-display text-3xl sm:text-[38px] font-black text-[#4A3F35] tracking-tight leading-tight">
            {t.quality.titlePrefix} <span className="text-[#C9A86A]">STE BELHAJ SUD</span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#C9A86A]" />

          <p
            className={`mt-3 text-sm sm:text-[15px] text-[#8A7A6B] leading-relaxed max-w-[680px] mx-auto ${
              isAr ? 'font-ar' : ''
            }`}
          >
            {t.quality.subtitle}
          </p>
        </div>

        {/* 4-Column Responsive Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEP_META.map((meta, idx) => {
            const Icon = meta.icon;
            const copy = t.quality.steps[idx];
            return (
              <div
                key={meta.num}
                className="group flex flex-col rounded-[20px] bg-[#FFFFFF] border border-[#D9D9D9] hover:border-[#C9A86A] p-6 text-start transition-all duration-300 hover:-translate-y-1 shadow-[0_6px_22px_rgba(74,63,53,0.06)] hover:shadow-[0_14px_32px_rgba(74,63,53,0.12)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="w-11 h-11 rounded-xl bg-[#E8DCC8]/55 border border-[#D9D9D9] inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <Icon className="w-5 h-5 text-[#C9A86A]" />
                  </span>
                  <span className="font-mono text-xl font-black text-[#C9A86A] font-tabular">
                    {meta.num}
                  </span>
                </div>

                <h3
                  className={`mt-5 font-display text-lg font-extrabold text-[#4A3F35] leading-snug ${
                    isAr ? 'font-ar' : ''
                  }`}
                >
                  {meta.num} — {copy.title}
                </h3>

                {meta.norm && (
                  <p
                    dir="ltr"
                    className={`mt-1 text-[11px] font-extrabold text-[#C9A86A] tracking-wide font-mono ${
                      isAr ? 'text-right' : 'text-left'
                    }`}
                  >
                    {meta.norm}
                  </p>
                )}

                <p
                  className={`mt-3 text-sm text-[#8A7A6B] leading-relaxed ${
                    isAr ? 'font-ar' : ''
                  }`}
                >
                  {copy.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
