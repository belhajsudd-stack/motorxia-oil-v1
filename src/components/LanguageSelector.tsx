import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import {
  LANGUAGE_OPTIONS,
  Language,
  getLanguageOption,
} from '../i18n/translations';

interface LanguageSelectorProps {
  lang: Language;
  onSelectLang: (lang: Language) => void;
  variant?: 'desktop' | 'menu';
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  lang,
  onSelectLang,
  variant = 'desktop',
}) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const active = getLanguageOption(lang);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (variant === 'menu') {
    return (
      <div className="w-full space-y-2">
        <div className="grid grid-cols-2 gap-1.5">
          {LANGUAGE_OPTIONS.map((opt) => {
            const isSelected = opt.code === lang;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => onSelectLang(opt.code)}
                className={`h-9 px-2.5 rounded-xl border text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-[#FFC107]/20 border-[#FFC107]/60 text-[#FFC107]'
                    : 'bg-white/10 border-white/15 text-white/95 hover:bg-white/20'
                }`}
              >
                <span className="text-sm leading-none shrink-0" aria-hidden="true">
                  {opt.flag}
                </span>
                <span className="truncate">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={active.label}
        className="inline-flex items-center justify-center gap-1.5 h-[38px] px-[16px] py-[10px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 hover:border-[#FFC107]/60 text-white text-[14px] leading-none font-medium cursor-pointer transition-all duration-200 whitespace-nowrap shrink-0"
      >
        <span className="text-[14px] leading-none" aria-hidden="true">
          {active.flag}
        </span>
        <span>{active.short}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#FFC107] transition-transform duration-150 shrink-0 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute top-full end-0 mt-2 w-44 rounded-2xl bg-white border border-[#44739D]/25 shadow-[0_18px_46px_rgba(68,115,157,0.18)] p-1.5 z-50 space-y-0.5"
        >
          {LANGUAGE_OPTIONS.map((opt) => {
            const isSelected = opt.code === lang;
            return (
              <li key={opt.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onSelectLang(opt.code);
                    setOpen(false);
                  }}
                  className={`w-full px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#44739D]/12 text-[#0A439C]'
                      : 'text-[#111111] hover:bg-[#F2F6FA] hover:text-[#0A439C]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <span className="text-base leading-none shrink-0" aria-hidden="true">
                      {opt.flag}
                    </span>
                    <span className="truncate">{opt.label}</span>
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 shrink-0 text-[#0A439C]" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
