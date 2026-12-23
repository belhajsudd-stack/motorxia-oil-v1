import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Language } from '../data/motorxiaData';
import { getTranslations, isRtlLanguage } from '../i18n/translations';

interface FaqSectionProps {
  lang: Language;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ lang }) => {
  const isAr = isRtlLanguage(lang);
  const t = getTranslations(lang);
  // 4th question expanded by default
  const [openIndex, setOpenIndex] = useState<number | null>(3);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      dir={isAr ? 'rtl' : 'ltr'}
      aria-labelledby="faq-heading"
      className="w-full min-h-[74vh] bg-[#F8F9FA] text-[#111111] py-14 sm:py-20"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        {/* Page Heading */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <p
            className={`text-xs font-bold text-[#44739D] mb-2.5 ${
              isAr ? 'font-ar text-[13px]' : 'uppercase tracking-[0.2em]'
            }`}
          >
            {t.faq.eyebrow}
          </p>
          <h1
            id="faq-heading"
            className={`text-3xl sm:text-[42px] font-black text-[#0A439C] leading-[1.2] tracking-tight ${
              isAr ? 'font-ar' : 'font-display'
            }`}
          >
            {t.faq.title}
          </h1>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#FFC107]" />
          <p
            className={`mt-4 text-sm sm:text-base text-[#111111]/75 leading-relaxed max-w-2xl mx-auto ${
              isAr ? 'font-ar' : ''
            }`}
          >
            {t.faq.subtitle}
          </p>
        </div>

        {/* 4 Accordion Cards — White with Palette Blue Borders & Soft Shadow */}
        <div className="max-w-3xl mx-auto space-y-4">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const triggerId = `faq-trigger-${idx}`;

            return (
              <div
                key={idx}
                className={`rounded-2xl bg-white border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-[#0A439C] shadow-[0_12px_32px_rgba(10,67,156,0.1)]'
                    : 'border-[#44739D]/25 shadow-[0_4px_18px_rgba(68,115,157,0.06)] hover:border-[#0A439C]/60'
                }`}
              >
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(idx)}
                  className="w-full px-5 sm:px-7 py-5 sm:py-6 flex items-center justify-between gap-4 text-start cursor-pointer"
                >
                  <span
                    className={`text-[15px] sm:text-[18px] font-extrabold leading-snug transition-colors ${
                      isOpen ? 'text-[#0A439C]' : 'text-[#0A439C]/90'
                    } ${isAr ? 'font-ar' : ''}`}
                  >
                    {item.q}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-full border inline-flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? 'border-[#0A439C] bg-[#0A439C] text-white'
                        : 'border-[#44739D]/30 bg-[#F2F6FA] text-[#0A439C]'
                    }`}
                  >
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={`px-5 sm:px-7 pb-6 pt-3 border-t border-[#44739D]/15 text-sm sm:text-[15px] text-[#111111]/80 leading-relaxed ${
                      isAr ? 'font-ar' : ''
                    }`}
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
