import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { Language } from '../data/motorxiaData';
import { getTranslations, isRtlLanguage } from '../i18n/translations';
import { TEMP_CONTACT, buildTempWhatsAppUrl } from './FloatingWhatsAppButton';

interface ContactPageViewProps {
  lang: Language;
  onGoOrder: () => void;
}

const TEMP_EMAIL = 'contact@motorxia-oil.ma';

const TIKIOUINE_OSM_EMBED =
  'https://www.openstreetmap.org/export/embed.html?bbox=-9.5450%2C30.3650%2C-9.4550%2C30.4150&layer=mapnik&marker=30.3910%2C-9.5000';
const TIKIOUINE_MAP_LINK =
  'https://www.openstreetmap.org/?mlat=30.3910&mlon=-9.5000#map=14/30.3910/-9.5000';
const TIKIOUINE_DIRECTIONS_LINK =
  'https://www.openstreetmap.org/directions?to=30.3910,-9.5000';

export const ContactPageView: React.FC<ContactPageViewProps> = ({
  lang,
  onGoOrder,
}) => {
  const isAr = isRtlLanguage(lang);
  const t = getTranslations(lang);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [readyWaUrl, setReadyWaUrl] = useState<string | null>(null);

  const directWaUrl = buildTempWhatsAppUrl(
    'Salam STE BELHAJ SUD, je souhaite des informations sur vos produits.'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setErrorMsg(
        isAr ? 'المرجو إدخال الاسم الكامل.' : 'Veuillez saisir votre nom.'
      );
      return;
    }
    if (message.trim().length < 3) {
      setErrorMsg(
        isAr ? 'المرجو كتابة رسالتك.' : 'Veuillez écrire votre message.'
      );
      return;
    }
    setErrorMsg('');

    const waText = [
      'Nouveau Message — STE BELHAJ SUD',
      `• Nom : ${name.trim()}`,
      email.trim() ? `• Email : ${email.trim()}` : '',
      subject.trim() ? `• Sujet : ${subject.trim()}` : '',
      '',
      `Message :`,
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n');

    const url = buildTempWhatsAppUrl(waText);
    setReadyWaUrl(url);

    // Open WhatsApp via anchor click (safe inside preview iframes without window.open)
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const labels = {
    formTitle: isAr ? 'إرسال رسالة' : 'Envoyer un Message',
    namePlaceholder: isAr ? 'الاسم الكامل' : 'Nom',
    emailPlaceholder: isAr ? 'البريد الإلكتروني' : 'Email',
    subjectPlaceholder: isAr ? 'الموضوع' : 'Sujet',
    messagePlaceholder: isAr ? 'رسالتك...' : 'Message',
    sendBtn: isAr ? 'إرسال' : 'Envoyer',
    infoTitle: isAr ? 'معلومات الاتصال' : 'Contact',
    addressTitle: isAr ? 'العنوان' : 'ADRESSE',
    phoneTitle: isAr ? 'الهاتف' : 'TÉLÉPHONE',
    emailTitle: isAr ? 'البريد الإلكتروني' : 'EMAIL',
    sentTitle: isAr ? 'رسالتك جاهزة على واتساب' : 'Message prêt sur WhatsApp',
    sentSub: isAr
      ? 'اضغط على الزر أسفله لمتابعة المحادثة مباشرة مع فريقنا.'
      : 'Si WhatsApp ne s’est pas ouvert automatiquement, cliquez ci-dessous pour envoyer votre message.',
    openWaBtn: isAr ? 'فتح واتساب' : 'Ouvrir WhatsApp',
    newMsgBtn: isAr ? 'إرسال رسالة أخرى' : 'Nouveau message',
  };

  return (
    <section
      dir={isAr ? 'rtl' : 'ltr'}
      className="w-full bg-[#F2F3F5] text-[#1A1A1A] min-h-[76vh] pb-16"
    >
      {/* Page Header: Dark Blue dissolving into light grey with orange accent */}
      <div className="w-full bg-[linear-gradient(180deg,#0F4C81_0%,#0F4C81_62%,rgba(15,76,129,0.18)_88%,#F2F3F5_100%)] pt-14 sm:pt-16 pb-10 sm:pb-12">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 text-center sm:text-start">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316] mb-2">
            {t.contact.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-[42px] font-black text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.20)] tracking-tight leading-tight">
            {(() => {
              const words = t.contact.title.trim().split(' ');
              if (words.length > 1) {
                return (
                  <>
                    {words.slice(0, -1).join(' ')}{' '}
                    <span className="text-[#F97316]">{words[words.length - 1]}</span>
                  </>
                );
              }
              return t.contact.title;
            })()}
          </h1>
          <div className="mt-3 mx-auto sm:mx-0 h-1 w-16 rounded-full bg-[#F97316]" />
        </div>
      </div>

      {/* Main Contact Split: Form on top (mobile) / left (desktop), Info below / right */}
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 -mt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT: White Form Card */}
          <div className="order-1 lg:col-span-7 rounded-[24px] bg-white border border-[#8A8D93]/60 shadow-[0_14px_42px_rgba(15,76,129,0.08)] p-7 sm:p-11">
            <h2 className="font-display text-2xl sm:text-[32px] font-black text-[#0F4C81] tracking-tight leading-tight">
              {(() => {
                const words = labels.formTitle.trim().split(' ');
                if (words.length > 1) {
                  return (
                    <>
                      {words.slice(0, -1).join(' ')}{' '}
                      <span className="text-[#F97316]">{words[words.length - 1]}</span>
                    </>
                  );
                }
                return labels.formTitle;
              })()}
            </h2>

            {readyWaUrl ? (
              <div className="mt-8 rounded-2xl bg-[#FFF7ED] border border-[#8A8D93]/40 p-7 text-center space-y-4">
                <CheckCircle2 className="w-11 h-11 text-[#F97316] mx-auto" />
                <h3 className="font-display text-xl font-extrabold text-[#0F4C81]">
                  {labels.sentTitle}
                </h3>
                <p className="text-sm text-[#8A8D93] max-w-md mx-auto leading-relaxed">
                  {labels.sentSub}
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={readyWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto h-[48px] px-[28px] py-[14px] rounded-[12px] inline-flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#C2410C] text-white text-[15px] leading-none font-bold shadow-[0_8px_22px_rgba(249,115,22,0.30)] hover:-translate-y-[2px] transition-all duration-200 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>{labels.openWaBtn}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setReadyWaUrl(null);
                      setMessage('');
                      setSubject('');
                    }}
                    className="w-full sm:w-auto h-[48px] px-6 rounded-[12px] bg-white hover:bg-[#FFF7ED] border-[1.5px] border-[#0F4C81] text-[#0F4C81] text-[14px] leading-none font-bold cursor-pointer transition-colors"
                  >
                    {labels.newMsgBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-7">
                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-xl bg-[#FFF7ED] border border-[#F97316] text-[#C2410C] text-xs font-bold px-4 py-3"
                  >
                    {errorMsg}
                  </div>
                )}

                {/* Row 1: Nom | Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7">
                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      {labels.namePlaceholder}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={labels.namePlaceholder}
                      className="w-full bg-transparent text-[15px] text-[#1A1A1A] placeholder:text-[#8A8D93] pb-3 pt-1 border-0 border-b-[1.5px] border-[#8A8D93]/60 focus:border-[#F97316] focus:outline-none transition-colors duration-200"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      {labels.emailPlaceholder}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={labels.emailPlaceholder}
                      className="w-full bg-transparent text-[15px] text-[#1A1A1A] placeholder:text-[#8A8D93] pb-3 pt-1 border-0 border-b-[1.5px] border-[#8A8D93]/60 focus:border-[#F97316] focus:outline-none transition-colors duration-200"
                    />
                  </div>
                </div>

                {/* Row 2: Sujet */}
                <div>
                  <label htmlFor="contact-subject" className="sr-only">
                    {labels.subjectPlaceholder}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={labels.subjectPlaceholder}
                    className="w-full bg-transparent text-[15px] text-[#1A1A1A] placeholder:text-[#8A8D93] pb-3 pt-1 border-0 border-b-[1.5px] border-[#8A8D93]/60 focus:border-[#F97316] focus:outline-none transition-colors duration-200"
                  />
                </div>

                {/* Row 3: Message */}
                <div>
                  <label htmlFor="contact-message" className="sr-only">
                    {labels.messagePlaceholder}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={labels.messagePlaceholder}
                    className="w-full bg-transparent text-[15px] text-[#1A1A1A] placeholder:text-[#8A8D93] pb-3 pt-1 border-0 border-b-[1.5px] border-[#8A8D93]/60 focus:border-[#F97316] focus:outline-none resize-none transition-colors duration-200"
                  />
                </div>

                {/* Single Focal-Point Orange Submit Button */}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="h-[48px] px-[34px] py-[14px] rounded-full inline-flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#C2410C] text-white text-[16px] leading-none font-bold shadow-[0_10px_26px_rgba(249,115,22,0.34)] hover:-translate-y-[2px] hover:shadow-[0_14px_32px_rgba(194,65,12,0.40)] active:translate-y-0 cursor-pointer transition-all duration-200 whitespace-nowrap"
                  >
                    <span>{labels.sendBtn}</span>
                    <Send className={`w-4 h-4 text-white shrink-0 ${isAr ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT: Clean Contact Info Block */}
          <div className="order-2 lg:col-span-5 lg:pt-6 space-y-8">
            <div>
              <h2 className="font-display text-2xl sm:text-[32px] font-black text-[#0F4C81] tracking-tight leading-tight">
                {labels.infoTitle}
              </h2>
              <p className="mt-2.5 text-sm text-[#8A8D93] leading-relaxed max-w-md">
                {t.contact.note}
              </p>
            </div>

            <div className="space-y-6">
              {/* ADRESSE */}
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-xl bg-white border border-[#8A8D93]/60 shadow-sm inline-flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-[#F97316]" />
                </span>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#F97316]">
                    {labels.addressTitle}
                  </p>
                  <p className="mt-1 text-[16px] font-bold text-[#0F4C81] leading-snug">
                    {t.common.address}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#8A8D93]">
                    <Clock className="w-3.5 h-3.5 text-[#F97316]" />
                    <span>{t.common.hours}</span>
                  </p>
                </div>
              </div>

              <div className="h-px bg-[#8A8D93]/35" />

              {/* TÉLÉPHONE */}
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-xl bg-white border border-[#8A8D93]/60 shadow-sm inline-flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4 text-[#F97316]" />
                </span>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#F97316]">
                    {labels.phoneTitle}
                  </p>
                  <div className="mt-1 space-y-1">
                    <a
                      href={directWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="block text-[16px] font-bold text-[#0F4C81] hover:text-[#F97316] font-tabular transition-colors text-start"
                    >
                      {TEMP_CONTACT.whatsappDisplay}
                    </a>
                    <a
                      href={TEMP_CONTACT.phoneHref}
                      dir="ltr"
                      className="block text-[14px] font-semibold text-[#8A8D93] hover:text-[#0F4C81] font-tabular transition-colors text-start"
                    >
                      {TEMP_CONTACT.whatsappLocal}
                    </a>
                  </div>
                </div>
              </div>

              <div className="h-px bg-[#8A8D93]/35" />

              {/* EMAIL */}
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-xl bg-white border border-[#8A8D93]/60 shadow-sm inline-flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-4 h-4 text-[#F97316]" />
                </span>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#F97316]">
                    {labels.emailTitle}
                  </p>
                  <a
                    href={`mailto:${TEMP_EMAIL}`}
                    className="mt-1 block text-[16px] font-bold text-[#0F4C81] hover:text-[#F97316] transition-colors break-all"
                  >
                    {TEMP_EMAIL}
                  </a>
                </div>
              </div>
            </div>

            {/* Subtle secondary links keeping WhatsApp + Order accessible */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-[44px] px-5 rounded-[12px] inline-flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#C2410C] text-white text-[14px] leading-none font-bold shadow-[0_6px_18px_rgba(249,115,22,0.28)] hover:-translate-y-[1px] transition-all duration-200 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onGoOrder}
                className="h-[44px] px-5 rounded-[12px] bg-white hover:bg-[#FFF7ED] border-[1.5px] border-[#0F4C81] text-[#0F4C81] text-[14px] leading-none font-bold shadow-sm hover:-translate-y-[1px] cursor-pointer transition-all duration-200 whitespace-nowrap"
              >
                {t.common.orderProducts}
              </button>
            </div>
          </div>
        </div>

        {/* Clean Location Map Row */}
        <div className="mt-12 relative border border-[#8A8D93]/60 rounded-[24px] overflow-hidden bg-white shadow-[0_10px_32px_rgba(15,76,129,0.08)] min-h-[280px] sm:min-h-[320px]">
          <iframe
            title="Carte Tikiouine, Agadir, Maroc"
            src={TIKIOUINE_OSM_EMBED}
            loading="lazy"
            className="absolute inset-0 w-full h-full border-0"
          />

          <div className="relative z-10 m-4 inline-block max-w-[260px] rounded-2xl bg-white/95 backdrop-blur-xl shadow-lg border border-[#8A8D93]/60 p-4">
            <p className="text-sm font-extrabold text-[#0F4C81] leading-snug">
              STE BELHAJ SUD — Tikiouine
            </p>
            <p className="text-[11px] text-[#8A8D93] mt-0.5">
              {t.common.locationLabel}
            </p>
            <div className="mt-3 flex items-center gap-2">
              <a
                href={TIKIOUINE_MAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F97316] hover:bg-[#C2410C] text-white text-[11px] font-bold px-3.5 py-1.5 transition-all"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{t.common.openInMaps}</span>
              </a>
              <a
                href={TIKIOUINE_DIRECTIONS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.common.directions}
                className="w-8 h-8 rounded-full border border-[#8A8D93]/60 bg-[#FFF7ED] hover:bg-[#F97316] text-[#0F4C81] hover:text-white inline-flex items-center justify-center transition-colors shrink-0"
              >
                <Navigation className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
