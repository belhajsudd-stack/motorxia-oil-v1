import React from 'react';
import { Language } from '../data/motorxiaData';
import { getTranslations, isRtlLanguage } from '../i18n/translations';

interface AboutPageViewProps {
  lang: Language;
  onGoCatalog: () => void;
  onGoContact: () => void;
}

export const AboutPageView: React.FC<AboutPageViewProps> = ({
  lang,
  onGoCatalog,
  onGoContact,
}) => {
  const isAr = isRtlLanguage(lang);
  const t = getTranslations(lang);

  return (
    <section
      dir={isAr ? 'rtl' : 'ltr'}
      className="bg-[#F8F9FA] py-12 sm:py-16 min-h-[72vh]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="mb-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#44739D] mb-1.5">
            {t.about.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-[38px] font-black text-[#0A439C] tracking-tight leading-tight">
            {t.about.title}
          </h1>
          <div className="mt-2.5 h-1 w-16 rounded-full bg-[#FFC107]" />
        </div>

        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Content Card */}
          <div className="lg:col-span-7 rounded-[20px] bg-white border border-[#44739D]/20 shadow-[0_8px_30px_rgba(68,115,157,0.08)] p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-2xl sm:text-[28px] font-black text-[#0A439C] leading-snug">
                {t.about.heading}
              </h2>

              <p className="mt-4 text-sm text-[#111111]/80 leading-relaxed">
                {t.about.p1}
              </p>

              <p className="mt-3.5 text-sm text-[#111111]/80 leading-relaxed">
                {t.about.p2}
              </p>

              <ol className="mt-6 space-y-2.5 text-xs sm:text-[13px] font-bold text-[#111111] font-tabular">
                {t.about.bullets.map((line, i) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span className="text-[#0A439C] shrink-0">{`0${i + 1}.`}</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onGoCatalog}
                className="h-[48px] px-[28px] py-[14px] rounded-[12px] bg-white hover:bg-[#F2F6FA] border-[1.5px] border-[#0A439C] text-[#0A439C] text-[16px] leading-none font-bold shadow-sm cursor-pointer hover:-translate-y-[1px] transition-all duration-200 whitespace-nowrap"
              >
                {t.nav.products}
              </button>

              <button
                type="button"
                onClick={onGoContact}
                className="h-[48px] px-[28px] py-[14px] rounded-[12px] bg-[linear-gradient(135deg,#FFB300_0%,#FFC107_50%,#FFD54F_100%)] text-[#0A0F1E] text-[16px] leading-none font-bold shadow-[0_10px_26px_rgba(255,179,0,0.38)] hover:brightness-105 hover:-translate-y-[2px] hover:shadow-[0_14px_32px_rgba(255,179,0,0.5)] cursor-pointer transition-all duration-200 whitespace-nowrap"
              >
                {t.nav.contact}
              </button>
            </div>
          </div>

          {/* Right: Stylized Production Unit Diagram on clean light card */}
          <div className="lg:col-span-5 rounded-[20px] bg-white border border-[#44739D]/20 shadow-[0_8px_30px_rgba(68,115,157,0.08)] p-6 sm:p-8 flex flex-col justify-center">
            <div
              dir="ltr"
              className="rounded-2xl bg-[#F2F6FA] border border-[#44739D]/20 p-5 sm:p-6"
            >
              <div className="grid grid-cols-5 gap-2 sm:gap-3 items-end min-h-[150px] sm:min-h-[170px]">
                {/* Tank 01 */}
                <div className="col-span-1 h-[126px] sm:h-[146px] rounded-lg border-[1.5px] border-[#44739D] bg-white shadow-sm flex items-center justify-center px-1">
                  <span className="font-mono text-[8px] sm:text-[9px] font-bold tracking-wider text-[#44739D] text-center">
                    TANK 01
                  </span>
                </div>

                {/* Tank 02 */}
                <div className="col-span-1 h-[126px] sm:h-[146px] rounded-lg border-[1.5px] border-[#44739D] bg-white shadow-sm flex items-center justify-center px-1">
                  <span className="font-mono text-[8px] sm:text-[9px] font-bold tracking-wider text-[#44739D] text-center">
                    TANK 02
                  </span>
                </div>

                {/* Line 01 */}
                <div className="col-span-1 h-[126px] sm:h-[146px] rounded-lg border-[1.5px] border-[#0A439C] bg-white shadow-sm flex items-center justify-center px-1">
                  <span className="font-mono text-[8px] sm:text-[9px] font-bold tracking-wider text-[#0A439C] text-center">
                    LINE 01
                  </span>
                </div>

                {/* Gold Cylinder */}
                <div className="col-span-1 flex justify-center">
                  <div className="w-8 sm:w-9 h-[76px] rounded-md bg-[#FFC107] shadow-[0_6px_18px_rgba(255,193,7,0.35)]" />
                </div>

                {/* Royal Blue Cylinder */}
                <div className="col-span-1 flex justify-center">
                  <div className="w-8 sm:w-9 h-[86px] rounded-md bg-[#0A439C] shadow-[0_6px_18px_rgba(10,67,156,0.28)]" />
                </div>
              </div>

              {/* Pipeline Base Bar */}
              <div className="mt-4 h-[3px] w-full rounded-full bg-gradient-to-r from-[#44739D] via-[#0A439C] to-[#FFC107]" />
            </div>

            <p className="mt-5 text-xs font-semibold text-[#44739D] tracking-wide">
              MOTORXIA OIL — Tikiouine · Agadir · Maroc
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
