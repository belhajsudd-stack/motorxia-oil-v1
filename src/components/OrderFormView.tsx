import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Minus,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  CITY_OPTIONS,
  Language,
  STORE_INFO,
  ShopProduct,
  buildWhatsAppUrl,
} from '../data/motorxiaData';
import { getTranslations, isRtlLanguage } from '../i18n/translations';

export interface CartEntry {
  product: ShopProduct;
  size: string;
  qty: number;
}

interface OrderFormViewProps {
  lang: Language;
  products: ShopProduct[];
  items: CartEntry[];
  onUpdateQty: (idx: number, next: number) => void;
  onRemoveItem: (idx: number) => void;
  onClearCart: () => void;
  onGoCatalog: () => void;
  onBack: () => void;
}

interface SavedProductRow {
  id: string;
  productId: string;
  productLabel: string;
  size: string;
  qty: number;
}

const VOLUME_OPTIONS = ['1L', '1.8L', '4L', '5L', '20L', '200L'] as const;

function stripSizeFromTitle(raw: string): string {
  return raw
    .replace(/\s*\(\s*\d+(?:\.\d+)?\s*[lL]\s*\)\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const OrderFormView: React.FC<OrderFormViewProps> = ({
  lang,
  products,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onGoCatalog,
}) => {
  const isAr = isRtlLanguage(lang);
  const t = getTranslations(lang);

  const cleanProducts = useMemo(() => {
    const seen = new Set<string>();
    const list: { id: string; label: string }[] = [];
    for (const p of products) {
      const label = stripSizeFromTitle(p.catalogTitle ?? p.name);
      const key = label.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        list.push({ id: p.id, label });
      }
    }
    return list;
  }, [products]);

  const defaultProductId = cleanProducts[0]?.id ?? products[0]?.id ?? 'sae40';
  const seqRef = useRef(0);
  const saveLockRef = useRef(false);
  const formTopRef = useRef<HTMLDivElement | null>(null);
  const sizeDropdownRef = useRef<HTMLDivElement | null>(null);

  // Single compact top form state
  const [selectedProductId, setSelectedProductId] = useState(defaultProductId);
  const [selectedSize, setSelectedSize] = useState('');
  const [sizeMenuOpen, setSizeMenuOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    if (!sizeMenuOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        sizeDropdownRef.current &&
        !sizeDropdownRef.current.contains(e.target as Node)
      ) {
        setSizeMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSizeMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [sizeMenuOpen]);

  // Saved products table (compact rows below)
  const [savedRows, setSavedRows] = useState<SavedProductRow[]>([]);

  // Customer info
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [cityId, setCityId] = useState(CITY_OPTIONS[0].id);
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');

  const [itemError, setItemError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submittedWa, setSubmittedWa] = useState<string | null>(null);

  const city = useMemo(
    () => CITY_OPTIONS.find((c) => c.id === cityId) ?? CITY_OPTIONS[0],
    [cityId]
  );

  const formatBidons = (qty: number) => {
    const n = Math.max(1, qty);
    if (isAr) return `${n} ${n > 1 ? 'عبوات' : 'عبوة'}`;
    return `${n} ${n > 1 ? 'bidons' : 'bidon'}`;
  };

  const resetTopForm = () => {
    setSelectedProductId(defaultProductId);
    setSelectedSize('');
    setSizeMenuOpen(false);
    setQuantity(1);
    setEditingId(null);
    setItemError('');
  };

  const handleSaveProduct = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (saveLockRef.current) return;
    saveLockRef.current = true;
    window.setTimeout(() => {
      saveLockRef.current = false;
    }, 220);

    if (!selectedSize) {
      setItemError(
        isAr
          ? 'يرجى اختيار الحجم / السعة قبل حفظ المنتج.'
          : 'Veuillez sélectionner une Taille / Volume (1L, 1.8L, 4L, 5L, 20L ou 200L).'
      );
      return;
    }

    const prod =
      cleanProducts.find((p) => p.id === selectedProductId) ?? cleanProducts[0];
    const safeQty = Math.max(1, Math.min(500, quantity));

    if (editingId) {
      setSavedRows((prev) =>
        prev.map((row) =>
          row.id === editingId
            ? {
                ...row,
                productId: prod?.id ?? defaultProductId,
                productLabel: prod?.label ?? 'MOTORXIA OIL',
                size: selectedSize,
                qty: safeQty,
              }
            : row
        )
      );
    } else {
      seqRef.current += 1;
      const newId = `item-${seqRef.current}`;
      setSavedRows((prev) => [
        ...prev,
        {
          id: newId,
          productId: prod?.id ?? defaultProductId,
          productLabel: prod?.label ?? 'MOTORXIA OIL',
          size: selectedSize,
          qty: safeQty,
        },
      ]);
    }

    resetTopForm();
    if (submitError) setSubmitError('');
  };

  const handleEditRow = (row: SavedProductRow) => {
    setSelectedProductId(row.productId);
    setSelectedSize(row.size);
    setQuantity(row.qty);
    setEditingId(row.id);
    setItemError('');
    setSubmitError('');
    formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleDeleteRow = (rowId: string) => {
    setSavedRows((prev) => prev.filter((row) => row.id !== rowId));
    if (editingId === rowId) {
      resetTopForm();
    }
  };

  const totalBidons = useMemo(
    () => savedRows.reduce((sum, r) => sum + Math.max(1, r.qty), 0),
    [savedRows]
  );

  const handleConfirmReset = () => {
    onClearCart();
    setSavedRows([]);
    resetTopForm();
    setName('');
    setPhone('');
    setCityId(CITY_OPTIONS[0].id);
    setAddress('');
    setMessage('');
    setSubmitError('');
    setSubmittedWa(null);
  };

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    // Merge BOTH lists ('Produits enregistrés' on left + 'Panier de demande' on right), deduplicated by product + size
    const mergedMap = new Map<
      string,
      { label: string; size: string; qty: number }
    >();

    for (const row of savedRows) {
      const cleanLabel = stripSizeFromTitle(row.productLabel);
      const cleanSize = row.size.trim();
      const key = `${cleanLabel.toLowerCase()}__${cleanSize.toUpperCase()}`;
      if (!mergedMap.has(key)) {
        mergedMap.set(key, {
          label: cleanLabel,
          size: cleanSize,
          qty: Math.max(1, row.qty),
        });
      }
    }

    for (const it of items) {
      const cleanLabel = stripSizeFromTitle(
        it.product.catalogTitle ?? it.product.name
      );
      const cleanSize = it.size.trim();
      const key = `${cleanLabel.toLowerCase()}__${cleanSize.toUpperCase()}`;
      if (!mergedMap.has(key)) {
        mergedMap.set(key, {
          label: cleanLabel,
          size: cleanSize,
          qty: Math.max(1, it.qty),
        });
      }
    }

    const mergedProducts = Array.from(mergedMap.values());

    if (mergedProducts.length === 0) {
      setSubmitError(
        isAr
          ? 'يرجى تسجيل منتج واحد على الأقل أو إضافته إلى السلة قبل الإرسال عبر واتساب.'
          : 'Veuillez enregistrer au moins un produit ou en ajouter au panier avant d’envoyer la demande.'
      );
      return;
    }
    if (name.trim().length < 2) {
      setSubmitError(t.order.errorName);
      return;
    }
    if (phone.replace(/\D/g, '').length < 9) {
      setSubmitError(t.order.errorPhone);
      return;
    }
    setSubmitError('');

    const numberedLines = mergedProducts.map((entry, idx) => {
      const qtyWord = entry.qty > 1 ? 'bidons' : 'bidon';
      return `${idx + 1}. ${entry.label}, Taille: ${entry.size}, Quantité: ${entry.qty} ${qtyWord}`;
    });

    const waText = [
      `Bonjour ${STORE_INFO.brand},`,
      ``,
      `Nouvelle commande:`,
      ...numberedLines,
      ``,
      `Nom: ${name.trim()}`,
      `Téléphone: ${phone.trim()}`,
      `Ville: ${city.labelFr}`,
      ...(address.trim() ? [`Adresse: ${address.trim()}`] : []),
      ...(message.trim() ? [`Message: ${message.trim()}`] : []),
      ``,
      `Merci de confirmer la disponibilité et le prix.`,
      `Cordialement`,
    ].join('\n');

    const waUrl = buildWhatsAppUrl(waText);
    setSubmittedWa(waUrl);

    // Open WhatsApp directly to 0661807680 via safe anchor click (no window.open)
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      dir={isAr ? 'rtl' : 'ltr'}
      className="bg-[#FFFFF0] py-12 sm:py-16 min-h-[72vh]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C9A86A] mb-1.5">
            {t.order.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-[38px] font-black text-[#4A3F35] tracking-tight leading-tight">
            {(() => {
              const words = t.order.title.trim().split(' ');
              if (words.length > 1) {
                return (
                  <>
                    {words.slice(0, -1).join(' ')}{' '}
                    <span className="text-[#C9A86A]">{words[words.length - 1]}</span>
                  </>
                );
              }
              return t.order.title;
            })()}
          </h1>
          <div className="mt-2.5 h-1 w-16 rounded-full bg-[#C9A86A]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-5">
            {/* 1. SINGLE COMPACT PRODUCT ENTRY FORM */}
            <div
              ref={formTopRef}
              className="rounded-[20px] bg-[#FFFFFF] border border-[#D9D9D9] shadow-[0_8px_28px_rgba(74,63,53,0.06)] p-5 sm:p-7 space-y-4"
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#D9D9D9]">
                <h2 className="text-[15px] font-black text-[#4A3F35]">
                  {editingId
                    ? isAr
                      ? 'تعديل المنتج'
                      : 'Modifier le produit'
                    : isAr
                      ? 'إضافة منتج إلى الطلب'
                      : 'Ajouter un produit'}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetTopForm}
                    className="text-xs font-bold text-[#C9A86A] hover:text-[#A67C52] hover:underline cursor-pointer"
                  >
                    {isAr ? 'إلغاء' : 'Annuler'}
                  </button>
                )}
              </div>

              {itemError && (
                <div
                  role="alert"
                  className="rounded-xl bg-[#E8DCC8]/60 border border-[#C9A86A] text-[#111111] text-xs font-bold px-4 py-2.5"
                >
                  {itemError}
                </div>
              )}

              {/* Produit (liste simple sans tailles) */}
              <div>
                <label
                  htmlFor="demande-product"
                  className="block text-[13px] font-extrabold text-[#4A3F35] mb-1.5"
                >
                  {t.order.productLabel}
                </label>
                <select
                  id="demande-product"
                  value={selectedProductId}
                  onChange={(e) => {
                    setSelectedProductId(e.target.value);
                    if (itemError) setItemError('');
                  }}
                  className="w-full h-[46px] px-3.5 rounded-[12px] border border-[#D9D9D9] bg-[#FFFFF0] text-sm font-semibold text-[#4A3F35] focus:outline-none focus:ring-2 focus:ring-[#C9A86A] focus:border-[#C9A86A]"
                >
                  {cleanProducts.map((p) => (
                    <option
                      key={p.id}
                      value={p.id}
                      className="bg-[#FFFFFF] text-[#4A3F35]"
                    >
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Taille / Volume (un seul bouton déroulant) */}
              <div ref={sizeDropdownRef} className="relative">
                <p className="block text-[13px] font-extrabold text-[#4A3F35] mb-1.5">
                  {isAr ? 'الحجم / السعة' : 'Taille / Volume'}{' '}
                  <span className="text-[#C9A86A]" aria-hidden="true">
                    *
                  </span>
                </p>

                <button
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={sizeMenuOpen}
                  onClick={() => setSizeMenuOpen((prev) => !prev)}
                  className={`w-full h-[46px] px-4 rounded-[12px] border-2 text-[14.5px] font-bold flex items-center justify-between gap-2 cursor-pointer transition-all duration-200 ${
                    selectedSize
                      ? 'bg-[#4A3F35] hover:bg-[#A67C52] border-[#4A3F35] hover:border-[#A67C52] text-white shadow-[0_6px_18px_rgba(74,63,53,0.22)]'
                      : 'bg-[#FFFFF0] hover:bg-[#E8DCC8]/50 border-[#C9A86A] text-[#4A3F35]'
                  }`}
                >
                  <span className="font-tabular">
                    {selectedSize
                      ? isAr
                        ? `الحجم: ${selectedSize} ✓`
                        : `Taille: ${selectedSize} ✓`
                      : isAr
                        ? 'اختر الحجم / السعة'
                        : 'Choisir Taille / Volume'}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      sizeMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {sizeMenuOpen && (
                  <ul
                    role="listbox"
                    aria-label={isAr ? 'الحجم / السعة' : 'Taille / Volume'}
                    className="absolute z-30 top-full mt-1.5 inset-x-0 rounded-[12px] bg-[#FFFFFF] border border-[#D9D9D9] shadow-[0_14px_34px_rgba(74,63,53,0.16)] py-1.5 overflow-hidden"
                  >
                    {VOLUME_OPTIONS.map((vol) => {
                      const isActive = selectedSize === vol;
                      return (
                        <li key={vol} role="option" aria-selected={isActive}>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedSize(vol);
                              setSizeMenuOpen(false);
                              if (itemError) setItemError('');
                            }}
                            className={`w-full px-4 py-2.5 text-[14px] font-bold font-tabular flex items-center justify-between cursor-pointer transition-colors ${
                              isActive
                                ? 'bg-[#E8DCC8] text-[#111111]'
                                : 'text-[#4A3F35] hover:bg-[#E8DCC8]/45'
                            }`}
                          >
                            <span>{vol}</span>
                            {isActive && (
                              <Check className="w-4 h-4 text-[#C9A86A] shrink-0" />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Quantité (- / +) */}
              <div>
                <label
                  htmlFor="demande-qty"
                  className="block text-[13px] font-extrabold text-[#4A3F35] mb-1.5"
                >
                  {t.order.qtyLabel}{' '}
                  <span className="text-[11px] font-semibold text-[#8A7A6B]">
                    ({isAr ? 'عدد العبوات' : 'nombre de bidons'})
                  </span>
                </label>
                <div className="inline-flex items-center gap-2.5 rounded-[12px] bg-[#E8DCC8]/55 border border-[#D9D9D9] p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    aria-label={isAr ? 'إنقاص الكمية' : 'Diminuer la quantité'}
                    disabled={quantity <= 1}
                    className="w-9 h-9 rounded-[9px] bg-[#FFFFFF] hover:bg-[#E8DCC8] border border-[#D9D9D9] text-[#4A3F35] inline-flex items-center justify-center cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    id="demande-qty"
                    type="number"
                    min={1}
                    max={500}
                    value={quantity}
                    onChange={(e) => {
                      const parsed = parseInt(e.target.value, 10);
                      setQuantity(
                        Number.isNaN(parsed) || parsed < 1
                          ? 1
                          : Math.min(500, parsed)
                      );
                    }}
                    className="w-14 h-9 text-center bg-[#FFFFFF] rounded-[9px] border border-[#D9D9D9] text-[15px] font-extrabold font-tabular text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#C9A86A]"
                  />
                  <button
                    type="button"
                    onClick={() => setQuantity((prev) => Math.min(500, prev + 1))}
                    aria-label={isAr ? 'زيادة الكمية' : 'Augmenter la quantité'}
                    className="w-9 h-9 rounded-[9px] bg-[#FFFFFF] hover:bg-[#E8DCC8] border border-[#D9D9D9] text-[#4A3F35] inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <span className="pe-2.5 text-xs font-bold text-[#4A3F35] whitespace-nowrap">
                    {formatBidons(quantity)}
                  </span>
                </div>
              </div>

              {/* Single Save Button: Enregistrer ce produit */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleSaveProduct}
                  className="w-full h-[48px] px-6 rounded-full bg-[#4A3F35] hover:bg-[#A67C52] text-white text-[16px] leading-none font-bold cursor-pointer shadow-[0_10px_26px_rgba(74,63,53,0.22)] hover:-translate-y-[2px] hover:shadow-[0_14px_32px_rgba(166,124,82,0.32)] active:translate-y-0 transition-all duration-200"
                >
                  {editingId
                    ? isAr
                      ? 'تحديث هذا المنتج'
                      : 'Mettre à jour ce produit'
                    : isAr
                      ? 'حفظ هذا المنتج'
                      : 'Enregistrer ce produit'}
                </button>
              </div>
            </div>

            {/* 2. COMPACT TABLE OF SAVED PRODUCTS */}
            <div className="rounded-[20px] bg-[#FFFFFF] border border-[#D9D9D9] shadow-[0_6px_24px_rgba(74,63,53,0.06)] overflow-hidden">
              <div className="px-5 py-3 bg-[#E8DCC8]/70 border-b border-[#D9D9D9] flex items-center justify-between gap-2">
                <h2 className="text-[14px] font-black text-[#4A3F35]">
                  {isAr ? 'المنتجات المسجلة' : 'Produits enregistrés'}
                </h2>
                <span className="text-[11.5px] font-bold text-[#C9A86A] font-tabular">
                  {savedRows.length}{' '}
                  {isAr
                    ? savedRows.length > 1
                      ? 'منتجات'
                      : 'منتج'
                    : savedRows.length > 1
                      ? 'produits'
                      : 'produit'}
                  {savedRows.length > 0 ? ` · ${formatBidons(totalBidons)}` : ''}
                </span>
              </div>

              {savedRows.length === 0 ? (
                <p className="px-5 py-5 text-xs font-medium text-[#8A7A6B] text-center">
                  {isAr
                    ? 'لم يتم تسجيل أي منتج بعد. اختر منتجاً وحجماً ثم اضغط «حفظ هذا المنتج».'
                    : 'Aucun produit enregistré. Choisissez un produit, une taille et cliquez sur « Enregistrer ce produit ».'}
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-start border-collapse">
                    <thead>
                      <tr className="border-b border-[#D9D9D9] bg-[#E8DCC8]/40 text-[11px] font-extrabold uppercase tracking-wider text-[#4A3F35]">
                        <th className="py-2.5 px-3 sm:px-4 text-start">
                          {isAr ? 'المنتج' : 'Produit'}
                        </th>
                        <th className="py-2.5 px-2 sm:px-3 text-center whitespace-nowrap">
                          {isAr ? 'الحجم' : 'Taille'}
                        </th>
                        <th className="py-2.5 px-2 sm:px-3 text-center whitespace-nowrap">
                          {isAr ? 'الكمية' : 'Quantité'}
                        </th>
                        <th className="py-2.5 px-3 sm:px-4 text-end whitespace-nowrap">
                          {isAr ? 'إجراءات' : 'Actions'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D9D9D9] text-[12.5px]">
                      {savedRows.map((row) => {
                        const isBeingEdited = editingId === row.id;
                        return (
                          <tr
                            key={row.id}
                            className={`transition-colors ${
                              isBeingEdited ? 'bg-[#E8DCC8]/55' : 'hover:bg-[#E8DCC8]/25'
                            }`}
                          >
                            <td className="py-2.5 px-3 sm:px-4 font-bold text-[#4A3F35] max-w-[180px] sm:max-w-[240px] truncate">
                              {row.productLabel}
                            </td>
                            <td className="py-2.5 px-2 sm:px-3 text-center whitespace-nowrap">
                              <span className="inline-block px-2 py-0.5 rounded-full bg-[#E8DCC8] text-[#111111] text-[11.5px] font-bold font-tabular border border-[#D9D9D9]">
                                {row.size}
                              </span>
                            </td>
                            <td className="py-2.5 px-2 sm:px-3 text-center font-bold font-tabular text-[#111111] whitespace-nowrap">
                              {row.qty}
                            </td>
                            <td className="py-2.5 px-3 sm:px-4 whitespace-nowrap">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleEditRow(row)}
                                  aria-label={isAr ? 'تعديل' : 'Modifier'}
                                  className="h-7 px-2.5 rounded-full bg-[#4A3F35] hover:bg-[#A67C52] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                                >
                                  <Pencil className="w-3 h-3 shrink-0 text-[#C9A86A]" />
                                  <span className="hidden sm:inline">
                                    {isAr ? 'تعديل' : 'Modifier'}
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteRow(row.id)}
                                  aria-label={isAr ? 'حذف' : 'Supprimer'}
                                  className="h-7 px-2.5 rounded-full bg-[#FFFFFF] hover:bg-[#E8DCC8] border border-[#D9D9D9] text-[#8A7A6B] hover:text-[#4A3F35] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                                >
                                  <Trash2 className="w-3 h-3 shrink-0" />
                                  <span className="hidden sm:inline">
                                    {isAr ? 'حذف' : 'Supprimer'}
                                  </span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* 3. CUSTOMER INFO + FINAL WHATSAPP SUBMIT */}
            <form
              onSubmit={handleSubmitWhatsApp}
              noValidate
              className="rounded-[20px] bg-[#FFFFFF] border border-[#D9D9D9] shadow-[0_8px_28px_rgba(74,63,53,0.06)] p-5 sm:p-7 space-y-4"
            >
              {submitError && (
                <div
                  role="alert"
                  className="rounded-xl bg-[#E8DCC8]/60 border border-[#C9A86A] text-[#111111] text-xs font-bold px-4 py-3"
                >
                  {submitError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="demande-name"
                    className="block text-xs font-bold text-[#4A3F35] mb-1.5"
                  >
                    {t.order.nameLabel}
                  </label>
                  <input
                    id="demande-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#D9D9D9] bg-[#FFFFF0] text-sm text-[#4A3F35] focus:outline-none focus:ring-2 focus:ring-[#C9A86A] focus:border-[#C9A86A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demande-phone"
                    className="block text-xs font-bold text-[#4A3F35] mb-1.5"
                  >
                    {t.order.phoneLabel}
                  </label>
                  <input
                    id="demande-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#D9D9D9] bg-[#FFFFF0] text-sm font-tabular text-[#4A3F35] focus:outline-none focus:ring-2 focus:ring-[#C9A86A] focus:border-[#C9A86A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="demande-city"
                    className="block text-xs font-bold text-[#4A3F35] mb-1.5"
                  >
                    {t.order.cityLabel}
                  </label>
                  <select
                    id="demande-city"
                    value={cityId}
                    onChange={(e) => setCityId(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#D9D9D9] bg-[#FFFFF0] text-sm text-[#4A3F35] focus:outline-none focus:ring-2 focus:ring-[#C9A86A] focus:border-[#C9A86A]"
                  >
                    {CITY_OPTIONS.map((c) => (
                      <option
                        key={c.id}
                        value={c.id}
                        className="bg-[#FFFFFF] text-[#4A3F35]"
                      >
                        {isAr ? c.labelAr : c.labelFr}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="demande-address"
                    className="block text-xs font-bold text-[#4A3F35] mb-1.5"
                  >
                    {t.order.addressLabel}
                  </label>
                  <input
                    id="demande-address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={t.order.addressPlaceholder}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#D9D9D9] bg-[#FFFFF0] text-sm text-[#4A3F35] placeholder:text-[#8A7A6B]/70 focus:outline-none focus:ring-2 focus:ring-[#C9A86A] focus:border-[#C9A86A]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="demande-message"
                  className="block text-xs font-bold text-[#4A3F35] mb-1.5"
                >
                  {t.order.messageLabel}
                </label>
                <textarea
                  id="demande-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-[#D9D9D9] bg-[#FFFFF0] text-sm text-[#4A3F35] focus:outline-none focus:ring-2 focus:ring-[#C9A86A] focus:border-[#C9A86A]"
                />
              </div>

              <button
                type="submit"
                className="w-full h-[48px] px-6 rounded-full bg-[#25D366] hover:bg-[#1EBE57] text-white text-[16px] leading-none font-bold inline-flex items-center justify-center gap-2.5 cursor-pointer shadow-[0_10px_26px_rgba(37,211,102,0.32)] hover:-translate-y-[2px] active:translate-y-0 transition-all duration-200"
              >
                <MessageCircle className="w-5 h-5 shrink-0 text-white" />
                <span>
                  {isAr
                    ? 'إرسال الطلب عبر واتساب'
                    : 'Envoyer la demande sur WhatsApp'}
                </span>
              </button>
            </form>
          </div>

          <aside className="lg:col-span-5 rounded-[20px] bg-[#FFFFFF] border border-[#D9D9D9] shadow-[0_8px_30px_rgba(74,63,53,0.06)] p-6 space-y-5">
            <div>
              <h2 className="text-xl font-black text-[#4A3F35]">
                {t.order.cartTitle}
              </h2>
              <p className="mt-1.5 text-xs text-[#8A7A6B] leading-relaxed">
                {t.order.cartNote}
              </p>
            </div>

            {items.length === 0 ? (
              <p className="text-xs text-[#8A7A6B] pt-1">
                {t.order.cartEmpty}
              </p>
            ) : (
              <>
                <ul className="space-y-3 divide-y divide-[#D9D9D9]">
                  {items.map((it, idx) => (
                    <li
                      key={`${it.product.id}-${it.size}-${idx}`}
                      className="pt-3 first:pt-0 flex items-center gap-3"
                    >
                      <div className="w-12 h-12 rounded-xl bg-[#E8DCC8]/50 border border-[#D9D9D9] p-1 flex items-center justify-center shrink-0">
                        <img
                          src={it.product.image}
                          alt={it.product.catalogTitle ?? it.product.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-[#4A3F35] truncate">
                          {it.product.catalogTitle ?? it.product.name}
                        </p>
                        <p className="text-[11px] font-semibold text-[#C9A86A]">
                          {it.size} · {t.common.priceOnRequest}
                        </p>
                        <div className="mt-1 inline-flex items-center gap-2 text-[#4A3F35]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(idx, Math.max(1, it.qty - 1))}
                            className="w-6 h-6 rounded border border-[#D9D9D9] bg-[#FFFFF0] hover:bg-[#E8DCC8] inline-flex items-center justify-center cursor-pointer text-[#4A3F35]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold font-tabular text-[#111111]">{it.qty}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(idx, it.qty + 1)}
                            className="w-6 h-6 rounded border border-[#D9D9D9] bg-[#FFFFF0] hover:bg-[#E8DCC8] inline-flex items-center justify-center cursor-pointer text-[#4A3F35]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(idx)}
                            aria-label={t.order.removeItem}
                            className="ms-2 text-[#8A7A6B] hover:text-[#A67C52] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <dl className="pt-4 border-t border-[#D9D9D9] space-y-2 text-xs">
                  <div className="flex justify-between">
                    <dt className="font-extrabold text-[#4A3F35]">{t.order.rateLabel}</dt>
                    <dd className="font-black text-[#C9A86A]">
                      {t.common.priceOnRequest}
                    </dd>
                  </div>
                </dl>
              </>
            )}

            <button
              type="button"
              onClick={onGoCatalog}
              className="w-full h-[48px] px-[24px] py-[14px] rounded-full bg-[#4A3F35] hover:bg-[#A67C52] text-[15px] leading-none font-bold text-white cursor-pointer hover:-translate-y-[1px] transition-all duration-200 shadow-sm"
            >
              {t.nav.products}
            </button>
          </aside>
        </div>
      </div>

      {/* Centered confirmation modal after sending on WhatsApp */}
      {submittedWa && (
        <div
          role="dialog"
          aria-modal="true"
          aria-live="polite"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A3F35]/45 backdrop-blur-sm"
        >
          <div className="w-full max-w-[460px] rounded-[22px] bg-[#FFFFFF] border-2 border-[#C9A86A] shadow-[0_24px_64px_rgba(74,63,53,0.28)] p-7 sm:p-8 text-center space-y-5">
            <div className="mx-auto w-16 h-16 rounded-full bg-[#E8DCC8] border-2 border-[#C9A86A] flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9 text-[#4A3F35]" />
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-xl sm:text-2xl font-black text-[#4A3F35] leading-tight">
                {isAr ? 'شكراً لك!' : 'Merci !'}
              </h2>
              <p className="text-[14.5px] sm:text-[15px] font-medium text-[#8A7A6B] leading-relaxed">
                {isAr
                  ? 'شكراً! تم إرسال طلبك بنجاح. سيتواصل معك فريقنا قريباً جداً عبر واتساب لتأكيد طلبك. شكراً لثقتك - STE BELHAJ SUD'
                  : 'Merci! Votre demande a été envoyée avec succès. Notre équipe vous contactera très vite sur WhatsApp pour confirmer votre commande. Merci pour votre confiance - STE BELHAJ SUD'}
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={handleConfirmReset}
                className="w-full h-[48px] px-8 rounded-full bg-[#4A3F35] hover:bg-[#A67C52] text-white text-[16px] font-bold cursor-pointer shadow-[0_10px_24px_rgba(74,63,53,0.22)] hover:-translate-y-[1px] transition-all duration-200"
              >
                OK
              </button>

              <a
                href={submittedWa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#1EBE57] text-white text-xs font-bold shadow-sm transition-colors mt-1"
              >
                <MessageCircle className="w-3.5 h-3.5 text-white shrink-0" />
                <span>
                  {isAr ? 'فتح واتساب مرة أخرى' : 'Ouvrir WhatsApp à nouveau'}
                </span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
