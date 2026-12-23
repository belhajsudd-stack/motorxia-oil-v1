import React from 'react';
import { FlaskConical, Microscope, Truck, Warehouse } from 'lucide-react';
import type { Language } from '../data/motorxiaData';
import { getTranslations, isRtlLanguage } from '../i18n/translations';

const STEP_META = [
  { num: '01', icon: FlaskConical },
  { num: '02', norm: 'ASTM D217 / D566', icon: Microscope },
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
      className="bg-white py-16 sm:py-20 border-t border-[#44739D]/15"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Centered Header */}
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block text-[#44739D] font-extrabold text-[12px] tracking-[0.18em] uppercase">
            {t.quality.eyebrow}
          </span>

          <h2 className="mt-3 font-display text-3xl sm:text-[38px] font-black text-[#0A439C] tracking-tight leading-tight">
            {t.quality.titlePrefix} <span className="text-[#0A439C]">MOTORXIA OIL</span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#FFC107]" />

          <p
            className={`mt-3 text-sm sm:text-[15px] text-[#111111]/75 leading-relaxed max-w-[680px] mx-auto ${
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
                className="group flex flex-col rounded-[20px] bg-white border border-[#44739D]/20 hover:border-[#0A439C] p-6 text-start transition-all duration-300 hover:-translate-y-1 shadow-[0_6px_22px_rgba(68,115,157,0.07)] hover:shadow-[0_14px_32px_rgba(10,67,156,0.11)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="w-11 h-11 rounded-xl bg-[#44739D]/10 border border-[#44739D]/25 inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <Icon className="w-5 h-5 text-[#0A439C]" />
                  </span>
                  <span className="font-mono text-xl font-black text-[#0A439C] font-tabular">
                    {meta.num}
                  </span>
                </div>

                <h3
                  className={`mt-5 font-display text-lg font-extrabold text-[#0A439C] leading-snug ${
                    isAr ? 'font-ar' : ''
                  }`}
                >
                  {meta.num} — {copy.title}
                </h3>

                {meta.norm && (
                  <p
                    dir="ltr"
                    className={`mt-1 text-[11px] font-extrabold text-[#44739D] tracking-wide font-mono ${
                      isAr ? 'text-right' : 'text-left'
                    }`}
                  >
                    {meta.norm}
                  </p>
                )}

                <p
                  className={`mt-3 text-sm text-[#111111]/70 leading-relaxed ${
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
