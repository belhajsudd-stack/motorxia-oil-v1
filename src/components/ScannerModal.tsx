import React, { useEffect, useId, useRef, useState } from 'react';
import { Camera, Loader2, X } from 'lucide-react';
import { Html5Qrcode } from 'html5-qrcode';
import { Language } from '../data/motorxiaData';
import { getTranslations, isRtlLanguage } from '../i18n/translations';

interface BarcodeDetectorResult {
  rawValue?: string;
}

interface BarcodeDetectorLike {
  detect: (source: ImageBitmapSource) => Promise<BarcodeDetectorResult[]>;
}

type BarcodeDetectorConstructor = new (options?: {
  formats?: string[];
}) => BarcodeDetectorLike;

interface ScannerModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
  onGoOrder?: () => void;
  onGoCatalog?: () => void;
  onOpenVerify: (code: string) => void;
}

function extractCodeFromRaw(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      const parsed = new URL(trimmed);
      const param = parsed.searchParams.get('code');
      if (param && param.trim()) return param.trim();
    }
  } catch {
    return trimmed;
  }
  return trimmed;
}

export const ScannerModal: React.FC<ScannerModalProps> = ({
  open,
  lang,
  onClose,
  onOpenVerify,
}) => {
  const isAr = isRtlLanguage(lang);
  const t = getTranslations(lang);
  const [code, setCode] = useState('');
  const [readingPhoto, setReadingPhoto] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const rawId = useId();
  const qrContainerId = `motorxia-qr-reader-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setCode('');
      setReadingPhoto(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }, [open]);

  if (!open) return null;

  const navigateNow = (rawCode: string) => {
    const clean = rawCode.trim() || 'INCONNU';
    onClose();
    onOpenVerify(clean);
  };

  const decodePhotoFile = async (file: File): Promise<string> => {
    // 1. Try native BarcodeDetector first (supports QR + 1D barcodes natively)
    const detectorCtor = (
      window as unknown as { BarcodeDetector?: BarcodeDetectorConstructor }
    ).BarcodeDetector;

    if (detectorCtor) {
      try {
        const detector = new detectorCtor({
          formats: ['qr_code', 'ean_13', 'ean_8', 'code_128', 'code_39', 'upc_a', 'upc_e'],
        });
        const bitmap = await createImageBitmap(file);
        const detected = await detector.detect(bitmap);
        if (typeof bitmap.close === 'function') bitmap.close();

        const raw = detected
          .find((r) => r.rawValue && r.rawValue.trim().length > 0)
          ?.rawValue?.trim();

        if (raw) return extractCodeFromRaw(raw);
      } catch {
        // Fall through to Html5Qrcode decoder
      }
    }

    // 2. Universal pure-JS fallback (works on Safari, Firefox, Chrome desktop & mobile)
    const qrReader = new Html5Qrcode(qrContainerId);
    try {
      const decodedText = await qrReader.scanFile(file, false);
      return extractCodeFromRaw(decodedText);
    } catch {
      return '';
    } finally {
      try {
        qrReader.clear();
      } catch {
        // Ignore cleanup errors
      }
    }
  };

  // Path 1: Photo only — reads code automatically and goes directly to /verify (never asks to type code)
  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setReadingPhoto(true);
    try {
      const extracted = await decodePhotoFile(file);
      navigateNow(extracted || 'CODE-ILLISIBLE');
    } finally {
      setReadingPhoto(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  // Path 2: Manual code only — goes directly to /verify (never requires a photo)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateNow(code);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.scanner.title}
      dir={isAr ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#44739D]/30 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Hidden mount node for universal Html5Qrcode file decoding */}
      <div id={qrContainerId} className="hidden" aria-hidden="true" />

      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[440px] rounded-[22px] bg-white border border-[#44739D]/25 shadow-[0_24px_70px_rgba(68,115,157,0.26)] p-5 sm:p-6 text-[#111111]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <img
              src="/assets/motorxia/logo-nobg.png"
              alt="MOTORXIA OIL"
              referrerPolicy="no-referrer"
              className="h-[48px] sm:h-[56px] w-auto object-contain select-none shrink-0"
            />
            <div>
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#44739D]">
                MOTORXIA OIL
              </p>
              <h2 className={`font-display text-lg font-black text-[#0A439C] leading-tight ${isAr ? 'font-ar' : ''}`}>
                {t.scanner.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="w-9 h-9 rounded-xl bg-[#F2F6FA] hover:bg-[#44739D]/15 border border-[#44739D]/25 inline-flex items-center justify-center text-[#0A439C] cursor-pointer shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className={`mt-3 text-xs text-[#111111]/75 ${isAr ? 'font-ar' : ''}`}>
          {t.scanner.chooseOne}
        </p>

        {/* OPTION 1 : Photo seule (aucun code à taper) */}
        <div className="mt-4 rounded-2xl bg-[#F2F6FA] border border-[#44739D]/20 p-4">
          <p className={`text-[11px] font-bold uppercase tracking-[0.14em] text-[#44739D] mb-2.5 ${isAr ? 'font-ar tracking-normal' : ''}`}>
            {t.scanner.option1Title}
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handlePhotoChange}
            className="hidden"
          />

          <button
            type="button"
            disabled={readingPhoto}
            onClick={() => fileInputRef.current?.click()}
            className="w-full h-[48px] px-[24px] py-[14px] rounded-[12px] bg-[linear-gradient(135deg,#FFB300_0%,#FFC107_50%,#FFD54F_100%)] text-[#0A0F1E] text-[15px] leading-none font-bold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-wait hover:brightness-105 hover:-translate-y-[2px] hover:shadow-[0_14px_32px_rgba(255,179,0,0.48)] transition-all duration-200 shadow-[0_10px_26px_rgba(255,179,0,0.36)]"
          >
            {readingPhoto ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#0A0F1E] shrink-0" />
                <span>{t.scanner.readingPhoto}</span>
              </>
            ) : (
              <>
                <Camera className="w-4 h-4 text-[#0A0F1E] shrink-0" />
                <span>{t.scanner.takePhoto}</span>
              </>
            )}
          </button>
        </div>

        {/* Séparateur clair OU */}
        <div className="my-4 flex items-center gap-3">
          <span className="h-px flex-1 bg-[#44739D]/20" />
          <span className="px-3 py-1 rounded-full bg-[#F2F6FA] border border-[#44739D]/25 text-[11px] font-black tracking-widest text-[#0A439C]">
            {t.scanner.or}
          </span>
          <span className="h-px flex-1 bg-[#44739D]/20" />
        </div>

        {/* OPTION 2 : Code seul (aucune photo demandée) */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-[#F2F6FA] border border-[#44739D]/20 p-4 space-y-2.5"
        >
          <label
            htmlFor="modal-scanner-code"
            className={`block text-[11px] font-bold uppercase tracking-[0.14em] text-[#44739D] ${isAr ? 'font-ar tracking-normal' : ''}`}
          >
            {t.scanner.option2Title}
          </label>
          <div className="flex gap-2">
            <input
              id="modal-scanner-code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              disabled={readingPhoto}
              placeholder={t.scanner.codePlaceholder}
              className="flex-1 h-11 px-3.5 rounded-xl border border-[#44739D]/30 bg-white text-xs sm:text-sm text-[#111111] font-mono placeholder:font-sans placeholder:text-[#44739D]/60 focus:outline-none focus:ring-2 focus:ring-[#0A439C] focus:border-[#0A439C] disabled:opacity-60"
            />
            <button
              type="button"
              disabled={readingPhoto}
              onClick={() => navigateNow(code)}
              className="h-11 px-5 rounded-xl bg-[#0A439C] hover:bg-[#08357C] text-white text-xs sm:text-sm font-extrabold cursor-pointer whitespace-nowrap transition-colors disabled:opacity-60"
            >
              {t.scanner.validate}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
