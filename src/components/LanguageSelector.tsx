import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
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

const DISPLAY_ORDER: Language[] = ['ar', 'fr', 'en', 'es', 'it', 'de', 'tr', 'pt'];

const ORDERED_OPTIONS = DISPLAY_ORDER
  .map((code) => LANGUAGE_OPTIONS.find((opt) => opt.code === code))
  .filter((opt): opt is (typeof LANGUAGE_OPTIONS)[number] => Boolean(opt));

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  lang,
  onSelectLang,
  variant = 'desktop',
}) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const active = getLanguageOption(lang);
  const buttonText = active.code === 'ar' ? active.label : active.short;

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: Event) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (variant === 'menu') {
    return (
      <div ref={rootRef} className="relative inline-block">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={active.label}
          className="inline-flex items-center justify-center gap-1.5 h-[38px] px-3.5 rounded-full bg-[#FFFDD0] hover:bg-[#F5F5DC] border border-[#EADFC8] hover:border-[#8A6F4D] text-[#4A3F35] text-[14px] leading-none font-semibold cursor-pointer transition-all duration-200 whitespace-nowrap"
        >
          <Globe className="w-4 h-4 text-[#8A6F4D] shrink-0" />
          <span className={active.code === 'ar' ? 'font-ar' : ''}>{buttonText}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-[#8A6F4D] transition-transform duration-150 shrink-0 ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>

        {open && (
          <ul
            role="listbox"
            className="mt-2 w-48 max-w-[calc(100vw-3rem)] rounded-2xl bg-[#FFFFF0] border border-[#EADFC8] shadow-[0_18px_46px_rgba(74,63,53,0.16)] p-1.5 z-50 space-y-0.5"
          >
            {ORDERED_OPTIONS.map((opt) => {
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
                        ? 'bg-[#F2D8C9]/60 text-[#4A3F35]'
                        : 'text-[#6B5D4F] hover:bg-[#F5F5DC] hover:text-[#4A3F35]'
                    }`}
                  >
                    <span className={`truncate ${opt.code === 'ar' ? 'font-ar' : ''}`}>
                      {opt.label}
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 shrink-0 text-[#8A6F4D]" />}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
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
        className="inline-flex items-center justify-center gap-1.5 h-[38px] px-[16px] py-[10px] rounded-full bg-[#FFFDD0] hover:bg-[#F5F5DC] border border-[#EADFC8] hover:border-[#8A6F4D] text-[#4A3F35] text-[14px] leading-none font-semibold cursor-pointer transition-all duration-200 whitespace-nowrap shrink-0"
      >
        <Globe className="w-4 h-4 text-[#8A6F4D] shrink-0" />
        <span className={active.code === 'ar' ? 'font-ar' : ''}>{buttonText}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#8A6F4D] transition-transform duration-150 shrink-0 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute top-full end-0 mt-2 w-44 rounded-2xl bg-[#FFFFF0] border border-[#EADFC8] shadow-[0_18px_46px_rgba(74,63,53,0.16)] p-1.5 z-50 space-y-0.5"
        >
          {ORDERED_OPTIONS.map((opt) => {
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
                      ? 'bg-[#F2D8C9]/60 text-[#4A3F35]'
                      : 'text-[#6B5D4F] hover:bg-[#F5F5DC] hover:text-[#4A3F35]'
                  }`}
                >
                  <span className={`truncate ${opt.code === 'ar' ? 'font-ar' : ''}`}>
                    {opt.label}
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 shrink-0 text-[#8A6F4D]" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
