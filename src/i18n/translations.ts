export type Language = 'fr' | 'ar' | 'en' | 'es' | 'de' | 'it' | 'pt' | 'tr';

export interface LanguageOption {
  code: Language;
  flag: string;
  label: string;
  short: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'fr', flag: '🇫🇷', label: 'Français', short: 'FR', dir: 'ltr' },
  { code: 'ar', flag: '🇲🇦', label: 'العربية', short: 'AR', dir: 'rtl' },
  { code: 'en', flag: '🇬🇧', label: 'English', short: 'EN', dir: 'ltr' },
  { code: 'es', flag: '🇪🇸', label: 'Español', short: 'ES', dir: 'ltr' },
  { code: 'de', flag: '🇩🇪', label: 'Deutsch', short: 'DE', dir: 'ltr' },
  { code: 'it', flag: '🇮🇹', label: 'Italiano', short: 'IT', dir: 'ltr' },
  { code: 'pt', flag: '🇵🇹', label: 'Português', short: 'PT', dir: 'ltr' },
  { code: 'tr', flag: '🇹🇷', label: 'Türkçe', short: 'TR', dir: 'ltr' },
];

export const LANG_STORAGE_KEY = 'motorxia_oil_lang';

const SUPPORTED_CODES = new Set<Language>(LANGUAGE_OPTIONS.map((l) => l.code));

export function getLanguageOption(lang: Language): LanguageOption {
  return LANGUAGE_OPTIONS.find((l) => l.code === lang) ?? LANGUAGE_OPTIONS[0];
}

export function isRtlLanguage(lang: Language): boolean {
  return lang === 'ar';
}

export function detectInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'fr';
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY) as Language | null;
    if (saved && SUPPORTED_CODES.has(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }

  const candidates: string[] = [];
  if (Array.isArray(window.navigator.languages)) {
    candidates.push(...window.navigator.languages);
  }
  if (window.navigator.language) {
    candidates.push(window.navigator.language);
  }

  for (const tag of candidates) {
    const base = tag.toLowerCase().split('-')[0] as Language;
    if (SUPPORTED_CODES.has(base)) {
      return base;
    }
  }
  return 'fr';
}

export function saveLanguagePreference(lang: Language): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors
  }
}

export interface SiteTranslations {
  nav: {
    home: string;
    products: string;
    about: string;
    faq: string;
    contact: string;
    scanner: string;
    cart: string;
    language: string;
    menu: string;
    closeMenu: string;
    viewCart: string;
    addedToCart: string;
  };
  common: {
    priceOnRequest: string;
    backToHome: string;
    backToProducts: string;
    viewAll: string;
    viewProduct: string;
    productSheet: string;
    addToCart: string;
    added: string;
    requestQuote: string;
    orderWhatsApp: string;
    orderProducts: string;
    reset: string;
    close: string;
    copy: string;
    copied: string;
    all: string;
    available: string;
    outOfStock: string;
    pending: string;
    verified: string;
    directions: string;
    openInMaps: string;
    officialWebsite: string;
    hours: string;
    address: string;
    locationLabel: string;
  };
  hero: {
    viewProduct: string;
    ourProducts: string;
    prevSlide: string;
    nextSlide: string;
    countries: string;
    deliveryMorocco: string;
    slides: {
      '10w40': { badge: string; desc: string; features: string[]; promo: string };
      sae40: { badge: string; desc: string; features: string[]; promo: string };
      '20w50': { badge: string; desc: string; features: string[]; promo: string };
    };
  };
  home: {
    fullRange: string;
    categoriesTitle: string;
    motorOilsLabel: string;
    popularTitle: string;
    popularSubtitle: string;
    viewAllProducts: string;
    popularEmptyTitle: string;
    popularEmptySub: string;
    industrialStandards: string;
    whyTitle: string;
    categories: Record<'huiles-moteur' | 'huiles-boite' | 'graisses' | 'refroidissement' | 'atf', { title: string; desc: string }>;
    whyLeft: string[];
    whyRight: string[];
    pillars: { num: string; title: string; desc: string }[];
  };
  quality: {
    eyebrow: string;
    titlePrefix: string;
    subtitle: string;
    steps: { title: string; desc: string }[];
  };
  catalog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    clearSearch: string;
    viscosity: string;
    type: string;
    category: string;
    loading: string;
    emptyTitle: string;
    emptySub: string;
    noResults: string;
  };
  productDetail: {
    formats: string;
    quantity: string;
    similarProducts: string;
    performance: string;
    viscosityGrades: string;
    code: string;
  };
  about: {
    eyebrow: string;
    title: string;
    heading: string;
    p1: string;
    p2: string;
    bullets: string[];
  };
  contact: {
    eyebrow: string;
    title: string;
    note: string;
    whatsappBtn: string;
    landlineBtn: string;
  };
  order: {
    eyebrow: string;
    title: string;
    nameLabel: string;
    phoneLabel: string;
    cityLabel: string;
    qtyLabel: string;
    productLabel: string;
    addressLabel: string;
    addressPlaceholder: string;
    messageLabel: string;
    submitBtn: string;
    cartTitle: string;
    cartNote: string;
    cartEmpty: string;
    rateLabel: string;
    readyTitle: string;
    readySub: string;
    sendWhatsApp: string;
    errorName: string;
    errorPhone: string;
    removeItem: string;
  };
  scanner: {
    title: string;
    chooseOne: string;
    option1Title: string;
    takePhoto: string;
    readingPhoto: string;
    or: string;
    option2Title: string;
    codePlaceholder: string;
    validate: string;
  };
  verify: {
    authenticTitle: string;
    scannedOn: string;
    nonAuthenticTitle: string;
    nonAuthenticHeadline: string;
    nonAuthenticSub: string;
    warning: string;
    scannedCode: string;
    rescan: string;
    rescanAnother: string;
    reportCounterfeit: string;
    whatsappHelp: string;
    missingCode: string;
    verifying: string;
    site2Error: string;
    awaitingSite2: string;
    awaitingSite2Sub: string;
    site2ProductPlaceholder: string;
    specsTitle: string;
    showAll: string;
    collapse: string;
    viscosity: string;
    norm: string;
    type: string;
    application: string;
    downloadPdf: string;
    priceLabel: string;
    verifiedStore: string;
    requestProductFr: string;
    requestProductAr: string;
    chatWhatsApp: string;
    quickReply: string;
    authenticityTitle: string;
    registeredMsg: string;
    reportIt: string;
    awaitingFooterMsg: string;
    copyCodeTitle: string;
    codePrefix: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  footer: {
    desc: string;
    linksTitle: string;
    contactTitle: string;
    location: string;
    slogan: string;
    rights: string;
  };
  pwa: {
    installBtn: string;
    installShort: string;
    guideTitle: string;
    guideSub: string;
    iosTitle: string;
    iosStep1: string;
    iosStep2: string;
    iosStep3: string;
    androidTitle: string;
    androidStep: string;
    desktopTitle: string;
    desktopStep: string;
    offline: string;
  };
  extra: {
    brandOilSubtitle: string;
    metaTitle: string;
    whatsappGreeting: string;
    whatsappOrderTemplate: string;
    whatsappHeroOrder: string;
    whatsappContactTitle: string;
    whatsappLabelName: string;
    whatsappLabelEmail: string;
    whatsappLabelSubject: string;
    whatsappLabelMessage: string;
    whatsappVerifyChecked: string;
    whatsappVerifyCode: string;
    whatsappVerifyGeneric: string;
    whatsappReportFake: string;
    mapTitle: string;
    promoTags: Record<string, string>;
    typeLabels: Record<string, string>;
    contactForm: {
      formTitle: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      subjectPlaceholder: string;
      messagePlaceholder: string;
      sendBtn: string;
      infoTitle: string;
      addressTitle: string;
      phoneTitle: string;
      emailTitle: string;
      sentTitle: string;
      sentSub: string;
      openWaBtn: string;
      newMsgBtn: string;
      errName: string;
      errMessage: string;
    };
    orderForm: {
      editProduct: string;
      addProduct: string;
      cancel: string;
      sizeLabel: string;
      sizeSelectedPrefix: string;
      chooseSize: string;
      qtyUnitHint: string;
      qtyDecrease: string;
      qtyIncrease: string;
      unitOne: string;
      unitMany: string;
      updateBtn: string;
      saveBtn: string;
      savedTitle: string;
      itemOne: string;
      itemMany: string;
      emptySaved: string;
      colProduct: string;
      colSize: string;
      colQty: string;
      colActions: string;
      editAction: string;
      deleteAction: string;
      errSize: string;
      errEmptyOrder: string;
      sendWhatsAppBtn: string;
      thanksTitle: string;
      thanksBody: string;
      openWaAgain: string;
      waGreeting: string;
      waNewOrder: string;
      waLabelSize: string;
      waLabelQty: string;
      waLabelName: string;
      waLabelPhone: string;
      waLabelCity: string;
      waLabelAddress: string;
      waLabelMessage: string;
      waClosing: string;
      waRegards: string;
    };
    verifyExtra: {
      scanAnother: string;
      retryAnotherCode: string;
      newCodeLabel: string;
      backHome: string;
      refLabel: string;
      site2Badge: string;
      lotLabel: string;
      expLabel: string;
      officialSubLabel: string;
    };
  };
}

const FR: BaseTranslations = {
  nav: {
    home: 'Accueil',
    products: 'Nos Produits',
    about: 'À Propos',
    faq: 'FAQ',
    contact: 'Contact',
    scanner: 'Scanner',
    cart: 'Panier',
    language: 'Langue',
    menu: 'Menu',
    closeMenu: 'Fermer le menu',
    viewCart: 'Voir panier',
    addedToCart: 'ajouté au panier',
  },
  common: {
    priceOnRequest: 'Prix sur demande',
    backToHome: '← Retour à l’accueil',
    backToProducts: 'Retour aux produits',
    viewAll: 'Tout voir',
    viewProduct: 'Voir Produit',
    productSheet: 'Fiche produit',
    addToCart: 'Ajouter',
    added: 'Ajouter au panier',
    requestQuote: 'Demande Devis',
    orderWhatsApp: 'Commander via WhatsApp',
    orderProducts: 'Demande de Produits',
    reset: 'Réinitialiser',
    close: 'Fermer',
    copy: 'Copier',
    copied: 'Copié',
    all: 'Tous',
    available: 'En stock',
    outOfStock: 'Rupture',
    pending: 'En attente',
    verified: 'VÉRIFIÉ',
    directions: 'Itinéraire',
    openInMaps: 'Ouvrir dans Maps',
    officialWebsite: 'Visiter le site officiel',
    hours: 'Lun - Sam : 08h30 - 18h30',
    address: 'N°1207, Tikiouine, Agadir, Maroc',
    locationLabel: 'Tikiouine, Agadir, Maroc',
  },
  hero: {
    viewProduct: 'Voir Produit',
    ourProducts: 'Nos Produits',
    prevSlide: 'Slide précédent',
    nextSlide: 'Slide suivant',
    countries: 'Distributeur agréé',
    deliveryMorocco: 'Livraison Maroc',
    slides: {
      '10w40': {
        badge: 'TOUTE SAISON',
        desc: 'Démarrage facile à froid et économie carburant.',
        features: ['Démarrage à froid', 'Économie carburant', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'POPULAIRE',
      },
      sae40: {
        badge: 'BEST SELLER',
        desc: 'Protection maximum pour moteur essence et diesel.',
        features: ['Anti-usure renforcée', 'Pour climat chaud Maroc', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'PLUS DEMANDÉ',
      },
      '20w50': {
        badge: 'LE PLUS DEMANDÉ',
        desc: 'Performance haute température, idéal longs trajets.',
        features: ['Moteurs anciens & taxis', "Ne s'évapore pas", '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'TOP VENTE',
      },
    },
  },
  home: {
    fullRange: 'GAMME COMPLÈTE',
    categoriesTitle: 'Catégories de Produits',
    motorOilsLabel: 'Nos Produits',
    popularTitle: 'Nos Produits Populaires',
    popularSubtitle: 'Tous nos produits disponibles au magasin à Tikiouine, Agadir.',
    viewAllProducts: 'Voir tous les produits',
    popularEmptyTitle: "Les produits populaires seront affichés ici après la connexion avec le site de l'entreprise",
    popularEmptySub: 'En attente de connexion avec le site 2 - Stebelhajesudd',
    industrialStandards: 'NORMES INTERNATIONALES',
    whyTitle: 'Pourquoi MOTORXIA OIL',
    categories: {
      'huiles-moteur': { title: 'Huiles Moteur', desc: 'SAE 40, 5W-30, 10W-40, 15W-40, 20W-50, HD50' },
      'huiles-boite': { title: 'Huiles Boîte', desc: 'Transmissions manuelles & ponts' },
      graisses: { title: 'Graisses', desc: 'MP3, EP2, EP3 multi-usages' },
      refroidissement: { title: 'Liquide Refroidissement', desc: 'Protection anti-surchauffe' },
      atf: { title: 'ATF', desc: 'Transmission automatique & DEX-VI' },
    },
    whyLeft: [
      'Produit 100% authentique, distributeur agréé.',
      'Stock toujours disponible à Tikiouine, Agadir, sans attente.',
      'Qualité constante garantie — Normes internationales API, OEM, ACEA, JASO.',
    ],
    whyRight: [
      'Large gamme pour voitures, camions et véhicules Off-Road.',
      'Adapté au climat du Maroc : protection et performance sur longs trajets.',
      'Prix juste et haute qualité, le meilleur rapport qualité-prix.',
    ],
    pillars: [
      { num: '01.', title: 'Qualité', desc: 'Formulations agréées conformes aux normes ACEA, API SN et constructeurs automobiles.' },
      { num: '02.', title: 'Protection', desc: 'Forte réduction de l’usure, des dépôts et de l’oxydation interne du moteur.' },
      { num: '03.', title: 'Performance', desc: 'Viscosité stable du démarrage à froid jusqu’aux longs trajets.' },
      { num: '04.', title: 'Distributeur agréé au Maroc', desc: 'Distribution agréée à Tikiouine, Agadir avec traçabilité complète.' },
    ],
  },
  quality: {
    eyebrow: 'Engagement Qualité STE BELHAJ SUD',
    titlePrefix: 'Qualité',
    subtitle: 'En tant que distributeur agréé, chaque produit MOTORXIA OIL suit 4 garanties strictes avant de vous être livré.',
    steps: [
      { title: 'Origine Certifiée', desc: 'Produits 100% originaux fournis directement avec conformité aux normes API, ACEA, OEM et JASO.' },
      { title: 'Vérification & Traçabilité', desc: 'Contrôle d’authenticité et suivi unitaire par code-barres EAN-13 et QR code.' },
      { title: 'Stockage Propre', desc: 'Stockage hermétique et protégé de l’humidité et de la poussière à Tikiouine, Agadir.' },
      { title: 'Livraison Rapide', desc: 'Expédition sécurisée vers Marrakech, Casablanca, Rabat, Fès, Agadir et Tanger.' },
    ],
  },
  catalog: {
    eyebrow: 'CATALOGUE OFFICIEL',
    title: 'Nos Produits',
    subtitle: "Découvrez notre gamme complète d'huiles moteur premium",
    searchPlaceholder: 'Rechercher un produit...',
    clearSearch: 'Effacer',
    viscosity: 'Viscosité',
    type: 'Type',
    category: 'Catégorie',
    loading: 'Chargement des produits...',
    emptyTitle: "Les produits seront affichés ici après la connexion avec le site de l'entreprise",
    emptySub: 'La page est prête, elle attend les produits du site 2 - Stebelhajesudd',
    noResults: 'Aucun produit trouvé pour votre recherche.',
  },
  productDetail: {
    formats: 'Formats disponibles :',
    quantity: 'Quantité',
    similarProducts: 'Produits similaires',
    performance: 'Performance',
    viscosityGrades: 'Grades de viscosité',
    code: 'Code',
  },
  about: {
    eyebrow: 'Distributeur Agréé · Tikiouine, Agadir',
    title: 'Qui Sommes-Nous',
    heading: 'Distributeur agréé des huiles moteur au Maroc',
    p1: 'Installé à Tikiouine, Agadir, STE BELHAJ SUD est le distributeur agréé au Maroc de lubrifiants automobiles conformes aux normes internationales API, ACEA, OEM et JASO.',
    p2: 'Nous mettons à votre disposition un stock permanent de produits 100% authentiques adaptés au climat marocain, aux longs trajets et aux exigences des professionnels.',
    bullets: [
      'Produits 100% authentiques avec garantie distributeur agréé',
      'Conditionnements disponibles : 1L, 1.8L, 4L, 5L, 20L et 200L',
      'Traçabilité unitaire par code-barres EAN-13',
    ],
  },
  contact: {
    eyebrow: 'DISTRIBUTEUR AGRÉÉ · AGADIR',
    title: 'Contact & Localisation',
    note: 'Visitez notre magasin à Tikiouine ou soumettez votre besoin via le formulaire Demande de Produits.',
    whatsappBtn: 'WhatsApp - Contactez-nous directement',
    landlineBtn: 'Numéro fixe - Appelez-nous',
  },
  order: {
    eyebrow: 'TRAITEMENT DIRECT',
    title: 'Demande de Produits',
    nameLabel: 'Nom complet / Garage',
    phoneLabel: 'Téléphone',
    cityLabel: 'Ville',
    qtyLabel: 'Quantité',
    productLabel: 'Produit',
    addressLabel: 'Adresse de livraison',
    addressPlaceholder: 'Quartier, rue, N°...',
    messageLabel: 'Message',
    submitBtn: 'Envoyer la demande',
    cartTitle: 'Panier de demande',
    cartNote: 'Les articles du panier sont inclus automatiquement avec votre demande.',
    cartEmpty: 'Aucun produit ajouté pour le moment.',
    rateLabel: 'Tarif',
    readyTitle: 'Votre demande est prête !',
    readySub: 'Cliquez ci-dessous pour envoyer votre demande directement sur WhatsApp.',
    sendWhatsApp: 'Envoyer sur WhatsApp',
    errorName: 'Veuillez indiquer votre nom complet / garage.',
    errorPhone: 'Numéro de téléphone invalide.',
    removeItem: 'Supprimer',
  },
  scanner: {
    title: 'Vérification Code Produit',
    chooseOne: 'Choisissez une seule option : la photo OU le code.',
    option1Title: 'Option 1 — Par photo uniquement',
    takePhoto: 'Photographier le code',
    readingPhoto: 'Lecture du code en cours...',
    or: 'OU',
    option2Title: 'Option 2 — Par saisie du code uniquement',
    codePlaceholder: 'Ex : MX240512A789',
    validate: 'Valider',
  },
  verify: {
    authenticTitle: 'Produit authentique',
    scannedOn: 'Scanné le',
    nonAuthenticTitle: 'Produit Non Authentique',
    nonAuthenticHeadline: "Ce produit n'est pas un produit MOTORXIA OIL officiel.",
    nonAuthenticSub: "Ce code n'existe pas dans notre système.",
    warning: 'Avertissement : Ne pas utiliser ce produit, il peut endommager votre moteur.',
    scannedCode: 'Code scanné',
    rescan: 'Rescanner',
    rescanAnother: 'Rescanner un autre code',
    reportCounterfeit: 'Signaler une contrefaçon',
    whatsappHelp: 'Assistance rapide par notre équipe',
    missingCode: 'Aucun code QR détecté',
    verifying: 'Vérification en cours...',
    site2Error: 'Connexion site 2 indisponible',
    awaitingSite2: 'En attente des données du site 2',
    awaitingSite2Sub: 'Scanné — en attente de Stebelhajesudd',
    site2ProductPlaceholder: 'Produit MOTORXIA OIL (Site 2)',
    specsTitle: 'Fiche technique',
    showAll: 'Tout voir',
    collapse: 'Réduire',
    viscosity: 'Viscosité',
    norm: 'Norme',
    type: 'Type',
    application: 'Application',
    downloadPdf: 'Télécharger la fiche complète (PDF)',
    priceLabel: 'Prix',
    verifiedStore: 'Point de vente vérifié',
    requestProductFr: 'Demander ce produit',
    requestProductAr: 'Formulaire de commande directe',
    chatWhatsApp: 'Discuter sur WhatsApp',
    quickReply: 'Réponse rapide - Conseils & disponibilité',
    authenticityTitle: "Vérification d'authenticité",
    registeredMsg: 'Ce produit est enregistré dans notre base.',
    reportIt: 'Contrefaçon ? Signalez-le.',
    awaitingFooterMsg: 'En attente du site 2 - Stebelhajesudd.',
    copyCodeTitle: 'Copier le code',
    codePrefix: 'Code :',
  },
  faq: {
    eyebrow: 'Réponses rapides',
    title: 'Questions fréquentes',
    subtitle: 'Tout ce que vous devez savoir sur le choix de la viscosité adaptée, la fréquence de vidange, la livraison et le paiement.',
    items: [
      {
        q: 'Quelle est la différence entre SAE 40 et 20W50 ?',
        a: 'SAE 40 est une huile monograde stable à chaud adaptée aux moteurs anciens, tandis que 20W50 est une huile multigrade fluide à froid et épaisse à chaud.',
      },
      {
        q: 'À quelle fréquence dois-je changer l’huile moteur ?',
        a: '5 000 km pour une huile minérale, 10 000 km pour une huile synthétique, ou tous les 6 mois.',
      },
      {
        q: 'Livrez-vous dans toutes les villes du Maroc ?',
        a: 'Oui, toutes les villes du Maroc : 24 à 48h pour Agadir, Marrakech et Casablanca, et 48 à 72h pour les autres villes.',
      },
      {
        q: 'Comment puis-je payer ma commande ?',
        a: 'Paiement en espèces à la livraison après contrôle, ou par virement bancaire pour les achats en gros et les distributeurs. Pas de paiement en ligne.',
      },
    ],
  },
  footer: {
    desc: 'Le distributeur agréé au Maroc pour la production et le conditionnement en Jordanie.',
    linksTitle: 'Nos Produits',
    contactTitle: 'Contact & Localisation',
    location: 'Tikiouine, Agadir, Maroc',
    slogan: 'La puissance qui protège votre moteur',
  },
};

const AR: BaseTranslations = {
  nav: {
    home: 'الرئيسية',
    products: 'منتجاتنا',
    about: 'من نحن',
    faq: 'الأسئلة الشائعة',
    contact: 'اتصل بنا',
    scanner: 'سكانر',
    cart: 'السلة',
    language: 'اللغة',
    menu: 'القائمة',
    closeMenu: 'إغلاق القائمة',
    viewCart: 'عرض السلة',
    addedToCart: 'تمت إضافته إلى السلة',
  },
  common: {
    priceOnRequest: 'السعر عند الطلب',
    backToHome: '← العودة للرئيسية',
    backToProducts: 'رجوع للمنتجات',
    viewAll: 'عرض الكل',
    viewProduct: 'عرض المنتج',
    productSheet: 'التفاصيل',
    addToCart: 'أضف للسلة',
    added: 'أضف للسلة',
    requestQuote: 'طلب تسعيرة / تأكيد',
    orderWhatsApp: 'طلب عبر واتساب',
    orderProducts: 'طلب المنتجات',
    reset: 'إعادة ضبط',
    close: 'إغلاق',
    copy: 'نسخ',
    copied: 'تم النسخ',
    all: 'الكل',
    available: 'متوفر',
    outOfStock: 'غير متوفر',
    pending: 'في الانتظار',
    verified: 'موثق',
    directions: 'الاتجاهات',
    openInMaps: 'فتح في الخريطة',
    officialWebsite: 'الموقع الرسمي',
    hours: 'الإثنين - السبت : 08:30 - 18:30',
    address: 'رقم 1207، تيكيوين، أكادير، المغرب',
    locationLabel: 'تيكيوين، أكادير، المغرب',
  },
  hero: {
    viewProduct: 'عرض المنتج',
    ourProducts: 'منتجاتنا',
    prevSlide: 'الشريحة السابقة',
    nextSlide: 'الشريحة التالية',
    countries: 'موزع معتمد',
    deliveryMorocco: 'التوصيل بالمغرب',
    slides: {
      '10w40': {
        badge: 'لجميع الفصول',
        desc: 'تشغيل سهل في البرد واقتصاد في استهلاك الوقود.',
        features: ['تشغيل فوري في الأجواء الباردة', 'اقتصاد في استهلاك الوقود', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'شائع ومميز',
      },
      sae40: {
        badge: 'الأكثر مبيعاً',
        desc: 'حماية قصوى لمحركات البنزين والديزل.',
        features: ['حماية معززة ضد التآكل', 'مناسب للأجواء الحارة في المغرب', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'الأكثر طلباً',
      },
      '20w50': {
        badge: 'الأكثر طلباً',
        desc: 'أداء عالٍ في الحرارة ومثالي للمسافات الطويلة.',
        features: ['مناسب للمحركات الكلاسيكية والطاكسيات', 'ثبات عالٍ ضد التبخر', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'الأكثر مبيعاً',
      },
    },
  },
  home: {
    fullRange: 'مجموعة كاملة',
    categoriesTitle: 'فئات المنتجات',
    motorOilsLabel: 'زيوت المحركات لدينا',
    popularTitle: 'اللزوجات الأكثر طلباً',
    popularSubtitle: 'تركيبات مختبرة لجميع محركاتكم في مختلف الظروف.',
    viewAllProducts: 'عرض جميع المنتجات',
    popularEmptyTitle: 'ستظهر المنتجات الأكثر طلباً هنا بعد الربط مع موقع الشركة',
    popularEmptySub: 'في انتظار الربط مع الموقع 2 - Stebelhajesudd',
    industrialStandards: 'المعايير الدولية',
    whyTitle: 'لماذا MOTORXIA OIL',
    categories: {
      'huiles-moteur': { title: 'زيوت المحركات', desc: 'SAE 40, 5W-30, 10W-40, 15W-40, 20W-50, HD50' },
      'huiles-boite': { title: 'زيوت علبة السرعة', desc: 'ناقل الحركة اليدوي والمحاور' },
      graisses: { title: 'الشحوم الصناعية', desc: 'MP3, EP2, EP3 متعددة الاستعمالات' },
      refroidissement: { title: 'سائل التبريد', desc: 'حماية ضد ارتفاع الحرارة' },
      atf: { title: 'ATF', desc: 'ناقل الحركة الأوتوماتيكي و DEX-VI' },
    },
    whyLeft: [
      'منتج أصلي 100%، موزع معتمد.',
      'متوفر دائماً في المحل، مخزون جاهز في تيكيوين، أكادير دون انتظار.',
      'جودة ثابتة ومضمونة وفق المعايير الدولية API و OEM و ACEA و JASO.',
    ],
    whyRight: [
      'تشكيلة واسعة للسيارات والشاحنات ومركبات الطرق الوعرة.',
      'مناسب لمناخ المغرب: حماية وأداء عالٍ في الحرارة والمسافات الطويلة.',
      'سعر مناسب وجودة عالية، أفضل قيمة مقابل الثمن.',
    ],
    pillars: [
      { num: '01.', title: 'الجودة', desc: 'تركيبات مرخصة مطابقة لمعايير ACEA و API SN ومصنعي السيارات.' },
      { num: '02.', title: 'الحماية', desc: 'تقليل قوي للتآكل والترسبات والأكسدة داخل المحرك.' },
      { num: '03.', title: 'الأداء', desc: 'لزوجة مستقرة من التشغيل البارد حتى المسافات الطويلة.' },
      { num: '04.', title: 'موزع معتمد في المغرب', desc: 'توزيع معتمد في تيكيوين، أكادير مع تتبع كامل.' },
    ],
  },
  quality: {
    eyebrow: 'التزام الجودة STE BELHAJ SUD',
    titlePrefix: 'الجودة',
    subtitle: 'كموزع معتمد، يلتزم كل منتج من MOTORXIA OIL بأربع ضمانات واضحة قبل وصوله إليك.',
    steps: [
      { title: 'منتج أصلي معتمد', desc: 'منتجات أصلية 100% مطابقة لمعايير API و ACEA و OEM و JASO العالمية.' },
      { title: 'التحقق والتتبع', desc: 'تحقق من الأصالة وتتبع كل وحدة عبر الكود بار EAN-13 ورمز QR.' },
      { title: 'تخزين نظيف ومحكم', desc: 'تخزين محكم في تيكيوين، أكادير، محمي من الرطوبة والغبار.' },
      { title: 'توصيل سريع وآمن', desc: 'توصيل سريع وآمن لمراكش، كازا، الرباط، فاس، أكادير، طنجة وجميع المدن.' },
    ],
  },
  catalog: {
    eyebrow: 'الكتالوج الرسمي',
    title: 'منتجاتنا',
    subtitle: 'اكتشف مجموعتنا الكاملة من زيوت المحركات عالية الجودة',
    searchPlaceholder: 'ابحث عن منتوج...',
    clearSearch: 'مسح البحث',
    viscosity: 'اللزوجة',
    type: 'النوع',
    category: 'الفئة',
    loading: 'جاري تحميل المنتوجات...',
    emptyTitle: 'سيتم عرض المنتوجات هنا بعد الربط مع موقع الشركة',
    emptySub: 'الصفحة جاهزة وتنتظر المنتوجات من الموقع 2 - Stebelhajesudd',
    noResults: 'لم يتم العثور على أي منتوج مطابق للبحث.',
  },
  productDetail: {
    formats: 'الحجم المتوفر:',
    quantity: 'الكمية',
    similarProducts: 'منتجات مشابهة',
    performance: 'الأداء',
    viscosityGrades: 'درجات اللزوجة',
    code: 'الرمز',
  },
  about: {
    eyebrow: 'موزع معتمد · تيكيوين، أكادير',
    title: 'من نحن',
    heading: 'الموزع المعتمد لزيوت المحركات في المغرب',
    p1: 'يتواجد محل STE BELHAJ SUD في تيكيوين بأكادير، وهو الموزع المعتمد في المغرب لزيوت السيارات المطابقة للمعايير الدولية API و ACEA و OEM و JASO.',
    p2: 'نوفر لزبائننا ستوك دائم من المنتجات الأصلية 100% المناسبة لمناخ المغرب، للمسافات الطويلة، ولمتطلبات مهنيي الميكانيك.',
    bullets: [
      'منتجات أصلية 100% بضمان موزع معتمد',
      'أحجام متوفرة: 1L، 1.8L، 4L، 5L، 20L و 200L',
      'تتبع كل وحدة عبر الكود بار EAN-13',
    ],
  },
  contact: {
    eyebrow: 'موزع معتمد · أكادير',
    title: 'التواصل والموقع',
    note: 'قم بزيارة محلنا في تيكيوين أو أرسل طلبك عبر استمارة طلب المنتجات.',
    whatsappBtn: 'واتساب - تواصل معنا مباشرة',
    landlineBtn: 'الرقم الثابت - اتصل بنا',
  },
  order: {
    eyebrow: 'معالجة مباشرة',
    title: 'طلب المنتجات',
    nameLabel: 'الاسم الكامل / الكراج',
    phoneLabel: 'الهاتف',
    cityLabel: 'المدينة',
    qtyLabel: 'الكمية',
    productLabel: 'المنتج',
    addressLabel: 'العنوان',
    addressPlaceholder: 'الحي، الشارع، الرقم...',
    messageLabel: 'رسالة',
    submitBtn: 'إرسال الطلب',
    cartTitle: 'سلة الطلب',
    cartNote: 'المنتجات المضافة إلى السلة تدرج تلقائياً مع طلبك.',
    cartEmpty: 'لم تتم إضافة أي منتج بعد.',
    rateLabel: 'السعر',
    readyTitle: 'تم تجهيز طلبك بنجاح!',
    readySub: 'اضغط على الزر الأخضر لإرسال الطلب مباشرة عبر واتساب.',
    sendWhatsApp: 'إرسال عبر واتساب',
    errorName: 'المرجو إدخال الاسم الكامل.',
    errorPhone: 'المرجو إدخال رقم هاتف صحيح.',
    removeItem: 'حذف',
  },
  scanner: {
    title: 'التحقق من الكود',
    chooseOne: 'اختر طريقة واحدة فقط: صور الكود أو اكتب الكود.',
    option1Title: 'الخيار 1 — بالصورة فقط',
    takePhoto: 'صور الكود',
    readingPhoto: 'جاري قراءة الكود...',
    or: 'أو',
    option2Title: 'الخيار 2 — بكتابة الكود فقط',
    codePlaceholder: 'مثال: MX240512A789',
    validate: 'تأكيد',
  },
  verify: {
    authenticTitle: 'منتج أصلي',
    scannedOn: 'تم الفحص في',
    nonAuthenticTitle: 'منتج غير أصلي',
    nonAuthenticHeadline: 'هذا المنتج ليس منتج MOTORXIA OIL رسمي.',
    nonAuthenticSub: 'هذا الكود غير موجود في نظامنا.',
    warning: 'تحذير: لا تستعمل هذا المنتج، قد يضر بمحرك سيارتك.',
    scannedCode: 'الكود الممسوح',
    rescan: 'إعادة المسح',
    rescanAnother: 'إعادة مسح كود آخر',
    reportCounterfeit: 'التبليغ عن تزوير',
    whatsappHelp: 'مساعدة فورية من فريقنا',
    missingCode: 'لا يوجد كود QR',
    verifying: 'جاري التحقق...',
    site2Error: 'تعذر الاتصال بالموقع 2',
    awaitingSite2: 'في انتظار بيانات الموقع 2',
    awaitingSite2Sub: 'الموقع 2 - Stebelhajesudd غير مربوط بعد',
    site2ProductPlaceholder: 'اسم المنتوج (من الموقع 2)',
    specsTitle: 'البطاقة التقنية',
    showAll: 'عرض الكل',
    collapse: 'إخفاء',
    viscosity: 'اللزوجة',
    norm: 'المعيار',
    type: 'النوع',
    application: 'الاستعمال',
    downloadPdf: 'تحميل البطاقة الكاملة (PDF)',
    priceLabel: 'السعر',
    verifiedStore: 'نقطة بيع معتمدة',
    requestProductFr: 'طلب المنتج',
    requestProductAr: 'نموذج الطلب المباشر',
    chatWhatsApp: 'تواصل عبر واتساب',
    quickReply: 'رد سريع - استشارة وتوفر المنتج',
    authenticityTitle: 'التحقق من الأصالة',
    registeredMsg: 'هذا المنتج مسجل في قاعدة بياناتنا.',
    reportIt: 'بلغ عن تزوير.',
    awaitingFooterMsg: 'في انتظار الربط مع الموقع 2 - Stebelhajesudd.',
    copyCodeTitle: 'نسخ الكود',
    codePrefix: 'الكود:',
  },
  faq: {
    eyebrow: 'إجابات سريعة',
    title: 'الأسئلة الشائعة',
    subtitle: 'كل ما تحتاج معرفته حول اختيار اللزوجة المناسبة، وموعد تغيير الزيت، وطريقة التوصيل والدفع.',
    items: [
      {
        q: 'ما الفرق بين SAE 40 و 20W50؟',
        a: 'زيت SAE 40 أحادي الدرجة ومستقر في درجات الحرارة العالية للمحركات القديمة، بينما 20W50 متعدد الدرجات يتميز بالسيولة عند التشغيل البارد والثبات عند الحرارة المرتفعة.',
      },
      {
        q: 'كم مرة يجب تغيير زيت المحرك؟',
        a: 'كل 5,000 كم للزيت المعدني، و10,000 كم للزيت الاصطناعي، أو كل 6 أشهر.',
      },
      {
        q: 'هل توفرون التوصيل إلى جميع المدن المغربية؟',
        a: 'نعم، نوصل إلى جميع مدن المغرب: خلال 24 إلى 48 ساعة لأكادير ومراكش والدار البيضاء، وخلال 48 إلى 72 ساعة لباقي المدن.',
      },
      {
        q: 'كيف يمكنني دفع قيمة طلبي؟',
        a: 'الدفع نقداً عند التوصيل بعد المعاينة، أو عبر التحويل البنكي لطلبات الجملة والموزعين. لا يوجد دفع عبر الإنترنت.',
      },
    ],
  },
  footer: {
    desc: 'الموزع المعتمد في المغرب | الإنتاج والتعبئة في الأردن',
    linksTitle: 'منتجاتنا',
    contactTitle: 'التواصل والموقع',
    location: 'تيكيوين، أكادير، المغرب',
    slogan: 'القوة التي تحمي محركك',
  },
};

const EN: BaseTranslations = {
  nav: {
    home: 'Home',
    products: 'Our Products',
    about: 'About Us',
    faq: 'FAQ',
    contact: 'Contact',
    scanner: 'Scanner',
    cart: 'Cart',
    language: 'Language',
    menu: 'Menu',
    closeMenu: 'Close menu',
    viewCart: 'View cart',
    addedToCart: 'added to cart',
  },
  common: {
    priceOnRequest: 'Price on request',
    backToHome: '← Back to home',
    backToProducts: 'Back to products',
    viewAll: 'View all',
    viewProduct: 'View Product',
    productSheet: 'Product sheet',
    addToCart: 'Add',
    added: 'Add to cart',
    requestQuote: 'Request Quote',
    orderWhatsApp: 'Order via WhatsApp',
    orderProducts: 'Product Inquiry',
    reset: 'Reset',
    close: 'Close',
    copy: 'Copy',
    copied: 'Copied',
    all: 'All',
    available: 'In stock',
    outOfStock: 'Out of stock',
    pending: 'Pending',
    verified: 'VERIFIED',
    directions: 'Directions',
    openInMaps: 'Open in Maps',
    officialWebsite: 'Visit official website',
    hours: 'Mon - Sat: 08:30 - 18:30',
    address: 'No. 1207, Tikiouine, Agadir, Morocco',
    locationLabel: 'Tikiouine, Agadir, Morocco',
  },
  hero: {
    viewProduct: 'View Product',
    ourProducts: 'Our Products',
    prevSlide: 'Previous slide',
    nextSlide: 'Next slide',
    countries: 'Authorized Distributor',
    deliveryMorocco: 'Delivery Morocco',
    slides: {
      '10w40': {
        badge: 'ALL-SEASON',
        desc: 'Easy cold starts and improved fuel economy.',
        features: ['Easy cold start', 'Fuel economy', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'POPULAR',
      },
      sae40: {
        badge: 'BEST SELLER',
        desc: 'Maximum protection for gasoline and diesel engines.',
        features: ['Reinforced anti-wear', 'Built for hot climates', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'MOST DEMANDED',
      },
      '20w50': {
        badge: 'HIGH DEMAND',
        desc: 'High-temperature performance, ideal for long trips.',
        features: ['Classic engines & taxis', 'Low oil evaporation', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'TOP SELLER',
      },
    },
  },
  home: {
    fullRange: 'FULL RANGE',
    categoriesTitle: 'Product Categories',
    motorOilsLabel: 'OUR ENGINE OILS',
    popularTitle: 'Our Popular Viscosities',
    popularSubtitle: 'Tested formulations for all your engines, in every condition.',
    viewAllProducts: 'View all products',
    popularEmptyTitle: 'Popular products will appear here after connecting to the company website',
    popularEmptySub: 'Waiting for connection with site 2 - Stebelhajesudd',
    industrialStandards: 'INTERNATIONAL STANDARDS',
    whyTitle: 'Why MOTORXIA OIL',
    categories: {
      'huiles-moteur': { title: 'Engine Oils', desc: 'SAE 40, 5W-30, 10W-40, 15W-40, 20W-50, HD50' },
      'huiles-boite': { title: 'Gear Oils', desc: 'Manual transmissions & axles' },
      graisses: { title: 'Greases', desc: 'MP3, EP2, EP3 multi-purpose' },
      refroidissement: { title: 'Coolant', desc: 'Anti-overheating protection' },
      atf: { title: 'ATF', desc: 'Automatic transmission & DEX-VI' },
    },
    whyLeft: [
      '100% authentic product from an authorized distributor.',
      'Stock always available in Tikiouine, Agadir, with no waiting.',
      'Consistent guaranteed quality — API, OEM, ACEA, JASO international standards.',
    ],
    whyRight: [
      'Wide range for cars, trucks and Off-Road vehicles.',
      'Suited to Morocco’s climate: protection and performance on long trips.',
      'Fair price and high quality — the best value for money.',
    ],
    pillars: [
      { num: '01.', title: 'Quality', desc: 'Licensed formulations compliant with ACEA, API SN and automaker standards.' },
      { num: '02.', title: 'Protection', desc: 'Strong reduction of wear, deposits and internal engine oxidation.' },
      { num: '03.', title: 'Performance', desc: 'Stable viscosity from cold starts to long distances.' },
      { num: '04.', title: 'Authorized Distributor in Morocco', desc: 'Authorized distribution in Tikiouine, Agadir with full traceability.' },
    ],
  },
  quality: {
    eyebrow: 'STE BELHAJ SUD Quality Commitment',
    titlePrefix: 'Quality',
    subtitle: 'As an authorized distributor, every MOTORXIA OIL product meets 4 strict guarantees before delivery.',
    steps: [
      { title: 'Certified Origin', desc: '100% original products complying with API, ACEA, OEM and JASO standards.' },
      { title: 'Verification & Traceability', desc: 'Authenticity verification and unit traceability via EAN-13 barcode and QR code.' },
      { title: 'Clean Storage', desc: 'Sealed, clean storage in Tikiouine, Agadir protected from moisture and dust.' },
      { title: 'Fast Delivery', desc: 'Fast and safe shipping across Marrakech, Casablanca, Rabat, Fes, Agadir and Tangier.' },
    ],
  },
  catalog: {
    eyebrow: 'OFFICIAL CATALOG',
    title: 'Our Products',
    subtitle: 'Discover our complete range of premium engine oils',
    searchPlaceholder: 'Search for a product...',
    clearSearch: 'Clear',
    viscosity: 'Viscosity',
    type: 'Type',
    category: 'Category',
    loading: 'Loading products...',
    emptyTitle: 'Products will be displayed here after connecting to the company website',
    emptySub: 'The page is ready and awaiting products from site 2 - Stebelhajesudd',
    noResults: 'No products found matching your search.',
  },
  productDetail: {
    formats: 'Available sizes:',
    quantity: 'Quantity',
    similarProducts: 'Similar products',
    performance: 'Performance',
    viscosityGrades: 'Viscosity Grades',
    code: 'Code',
  },
  about: {
    eyebrow: 'Authorized Distributor · Tikiouine, Agadir',
    title: 'About Us',
    heading: 'Authorized engine oil distributor in Morocco',
    p1: 'Based in Tikiouine, Agadir, STE BELHAJ SUD is the authorized distributor in Morocco of automotive lubricants meeting international API, ACEA, OEM and JASO standards.',
    p2: 'We maintain permanent stock of 100% authentic products tailored for Morocco’s climate, long distances and professional workshop demands.',
    bullets: [
      '100% authentic products backed by authorized distribution',
      'Available sizes: 1L, 1.8L, 4L, 5L, 20L and 200L',
      'Unit traceability via EAN-13 barcode',
    ],
  },
  contact: {
    eyebrow: 'AUTHORIZED DISTRIBUTOR · AGADIR',
    title: 'Contact & Location',
    note: 'Visit our store in Tikiouine or submit your request via the Product Inquiry form.',
    whatsappBtn: 'WhatsApp - Contact us directly',
    landlineBtn: 'Landline - Call us',
  },
  order: {
    eyebrow: 'DIRECT PROCESSING',
    title: 'Product Inquiry',
    nameLabel: 'Full name / Workshop',
    phoneLabel: 'Phone',
    cityLabel: 'City',
    qtyLabel: 'Quantity',
    productLabel: 'Product',
    addressLabel: 'Delivery address',
    addressPlaceholder: 'District, street, no...',
    messageLabel: 'Message',
    submitBtn: 'Send inquiry',
    cartTitle: 'Inquiry cart',
    cartNote: 'Items added to the cart are automatically included with your request.',
    cartEmpty: 'No products added yet.',
    rateLabel: 'Pricing',
    readyTitle: 'Your request is ready!',
    readySub: 'Click below to send your inquiry directly on WhatsApp.',
    sendWhatsApp: 'Send on WhatsApp',
    errorName: 'Please enter your full name / workshop.',
    errorPhone: 'Invalid phone number.',
    removeItem: 'Remove',
  },
  scanner: {
    title: 'Product Code Verification',
    chooseOne: 'Choose only one option: take a photo OR enter the code.',
    option1Title: 'Option 1 — Photo only',
    takePhoto: 'Photograph the code',
    readingPhoto: 'Reading code...',
    or: 'OR',
    option2Title: 'Option 2 — Manual code entry only',
    codePlaceholder: 'Ex: MX240512A789',
    validate: 'Verify',
  },
  verify: {
    authenticTitle: 'Authentic Product',
    scannedOn: 'Scanned on',
    nonAuthenticTitle: 'Non-Authentic Product',
    nonAuthenticHeadline: 'This is not an official MOTORXIA OIL product.',
    nonAuthenticSub: 'This code does not exist in our system.',
    warning: 'Warning: Do not use this product, it may damage your engine.',
    scannedCode: 'Scanned code',
    rescan: 'Rescan',
    rescanAnother: 'Rescan another code',
    reportCounterfeit: 'Report a counterfeit',
    whatsappHelp: 'Fast assistance from our team',
    missingCode: 'No QR code detected',
    verifying: 'Verifying...',
    site2Error: 'Site 2 connection unavailable',
    awaitingSite2: 'Awaiting data from site 2',
    awaitingSite2Sub: 'Scanned — awaiting Stebelhajesudd',
    site2ProductPlaceholder: 'MOTORXIA OIL Product (Site 2)',
    specsTitle: 'Technical sheet',
    showAll: 'View all',
    collapse: 'Collapse',
    viscosity: 'Viscosity',
    norm: 'Standard',
    type: 'Type',
    application: 'Application',
    downloadPdf: 'Download full sheet (PDF)',
    priceLabel: 'Price',
    verifiedStore: 'Verified point of sale',
    requestProductFr: 'Request product',
    requestProductAr: 'Direct order form',
    chatWhatsApp: 'Chat on WhatsApp',
    quickReply: 'Fast reply - Advice & availability',
    authenticityTitle: 'Authenticity verification',
    registeredMsg: 'This product is registered in our database.',
    reportIt: 'Counterfeit? Report it.',
    awaitingFooterMsg: 'Awaiting site 2 - Stebelhajesudd.',
    copyCodeTitle: 'Copy code',
    codePrefix: 'Code:',
  },
  faq: {
    eyebrow: 'Quick answers',
    title: 'Frequently Asked Questions',
    subtitle: 'Everything you need to know about choosing the right viscosity, oil change intervals, delivery and payment.',
    items: [
      {
        q: 'What is the difference between SAE 40 and 20W50?',
        a: 'SAE 40 is a monograde oil that stays stable at high temperatures for older engines, while 20W50 is a multigrade oil that flows easily when cold and remains thick when hot.',
      },
      {
        q: 'How often should I change my engine oil?',
        a: '5,000 km for mineral oil, 10,000 km for synthetic oil, or every 6 months.',
      },
      {
        q: 'Do you deliver to all cities in Morocco?',
        a: 'Yes, all cities in Morocco: 24–48h for Agadir, Marrakech and Casablanca, and 48–72h for other cities.',
      },
      {
        q: 'How can I pay for my order?',
        a: 'Cash on delivery after inspection, or bank transfer for wholesale orders and distributors. No online payment.',
      },
    ],
  },
  footer: {
    desc: 'Authorized distributor in Morocco | Production and bottling in Jordan.',
    linksTitle: 'Our Products',
    contactTitle: 'Contact & Location',
    location: 'Tikiouine, Agadir, Morocco',
    slogan: 'The power that protects your engine',
  },
};

const ES: BaseTranslations = {
  nav: {
    home: 'Inicio',
    products: 'Productos',
    about: 'Nosotros',
    faq: 'FAQ',
    contact: 'Contacto',
    scanner: 'Escáner',
    cart: 'Carrito',
    language: 'Idioma',
    menu: 'Menú',
    closeMenu: 'Cerrar menú',
    viewCart: 'Ver carrito',
    addedToCart: 'añadido al carrito',
  },
  common: {
    priceOnRequest: 'Precio bajo consulta',
    backToHome: '← Volver al inicio',
    backToProducts: 'Volver a productos',
    viewAll: 'Ver todo',
    viewProduct: 'Ver Producto',
    productSheet: 'Ficha técnica',
    addToCart: 'Añadir',
    added: 'Añadir al carrito',
    requestQuote: 'Solicitar Presupuesto',
    orderWhatsApp: 'Pedir por WhatsApp',
    orderProducts: 'Solicitud de Productos',
    reset: 'Restablecer',
    close: 'Cerrar',
    copy: 'Copiar',
    copied: 'Copiado',
    all: 'Todos',
    available: 'En stock',
    outOfStock: 'Agotado',
    pending: 'Pendiente',
    verified: 'VERIFICADO',
    directions: 'Cómo llegar',
    openInMaps: 'Abrir en Maps',
    officialWebsite: 'Offizielle Website besuchen',
    hours: 'Lun - Sáb: 08:30 - 18:30',
    address: 'N°1207, Tikiouine, Agadir, Marruecos',
    locationLabel: 'Tikiouine, Agadir, Marruecos',
  },
  hero: {
    viewProduct: 'Ver Producto',
    ourProducts: 'Nuestros Productos',
    prevSlide: 'Diapositiva anterior',
    nextSlide: 'Siguiente diapositiva',
    countries: 'Distribuidor autorizado',
    deliveryMorocco: 'Envío Marruecos',
    slides: {
      '10w40': {
        badge: 'TODO EL AÑO',
        desc: 'Arranque fácil en frío y ahorro de combustible.',
        features: ['Arranque en frío', 'Ahorro de combustible', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'POPULAR',
      },
      sae40: {
        badge: 'MÁS VENDIDO',
        desc: 'Máxima protección para motores gasolina y diésel.',
        features: ['Antidesgaste reforzado', 'Ideal clima cálido', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'MÁS SOLICITADO',
      },
      '20w50': {
        badge: 'ALTA DEMANDA',
        desc: 'Rendimiento a alta temperatura, ideal largos viajes.',
        features: ['Motores clásicos y taxis', 'No se evapora', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'TOP VENTAS',
      },
    },
  },
  home: {
    fullRange: 'GAMA COMPLETA',
    categoriesTitle: 'Categorías de Productos',
    motorOilsLabel: 'NUESTROS ACEITES',
    popularTitle: 'Viscosidades Populares',
    popularSubtitle: 'Fórmulas probadas para todos sus motores en cualquier condición.',
    viewAllProducts: 'Ver todos los productos',
    popularEmptyTitle: 'Los productos populares aparecerán aquí tras conectar con el sitio de la empresa',
    popularEmptySub: 'En espera de conexión con el sitio 2 - Stebelhajesudd',
    industrialStandards: 'NORMAS INTERNACIONALES',
    whyTitle: 'Por qué MOTORXIA OIL',
    categories: {
      'huiles-moteur': { title: 'Aceites de Motor', desc: 'SAE 40, 5W-30, 10W-40, 15W-40, 20W-50, HD50' },
      'huiles-boite': { title: 'Aceites de Caja', desc: 'Transmisiones manuales y ejes' },
      graisses: { title: 'Grasas', desc: 'MP3, EP2, EP3 multiuso' },
      refroidissement: { title: 'Refrigerante', desc: 'Protección contra sobrecalentamiento' },
      atf: { title: 'ATF', desc: 'Transmisión automática y DEX-VI' },
    },
    whyLeft: [
      'Producto 100% auténtico de distribuidor autorizado.',
      'Stock siempre disponible en Tikiouine, Agadir, sin esperas.',
      'Calidad constante garantizada — Normas API, OEM, ACEA, JASO.',
    ],
    whyRight: [
      'Amplia gama para coches, camiones y vehículos Off-Road.',
      'Adaptado al clima de Marruecos: protección y rendimiento en largos viajes.',
      'Precio justo y alta calidad, la mejor relación calidad-precio.',
    ],
    pillars: [
      { num: '01.', title: 'Calidad', desc: 'Fórmulas homologadas conformes a ACEA, API SN y fabricantes de automóviles.' },
      { num: '02.', title: 'Protección', desc: 'Fuerte reducción del desgaste, depósitos y oxidación interna del motor.' },
      { num: '03.', title: 'Rendimiento', desc: 'Viscosidad estable desde el arranque en frío hasta largos recorridos.' },
      { num: '04.', title: 'Distribuidor autorizado en Marruecos', desc: 'Distribución autorizada en Tikiouine, Agadir con trazabilidad total.' },
    ],
  },
  quality: {
    eyebrow: 'Compromiso de Calidad STE BELHAJ SUD',
    titlePrefix: 'Calidad',
    subtitle: 'Como distribuidor autorizado, cada producto MOTORXIA OIL cumple 4 garantías estrictas antes de la entrega.',
    steps: [
      { title: 'Origen Certificado', desc: 'Productos 100% originales conformes a las normas API, ACEA, OEM y JASO.' },
      { title: 'Verificación y Trazabilidad', desc: 'Control de autenticidad y seguimiento por código EAN-13 y código QR.' },
      { title: 'Almacenamiento Limpio', desc: 'Almacenamiento hermético y limpio en Tikiouine, Agadir protegido de humedad y polvo.' },
      { title: 'Entrega Rápida', desc: 'Envío rápido y seguro a Marrakech, Casablanca, Rabat, Fez, Agadir y Tánger.' },
    ],
  },
  catalog: {
    eyebrow: 'CATÁLOGO OFICIAL',
    title: 'Nuestros Productos',
    subtitle: 'Descubra nuestra gama completa de aceites de motor premium',
    searchPlaceholder: 'Buscar un producto...',
    clearSearch: 'Limpiar',
    viscosity: 'Viscosidad',
    type: 'Tipo',
    category: 'Categoría',
    loading: 'Cargando productos...',
    emptyTitle: 'Los productos se mostrarán aquí tras conectar con el sitio de la empresa',
    emptySub: 'La página está lista, esperando productos del sitio 2 - Stebelhajesudd',
    noResults: 'No se encontraron productos para su búsqueda.',
  },
  productDetail: {
    formats: 'Formatos disponibles:',
    quantity: 'Cantidad',
    similarProducts: 'Productos similares',
    performance: 'Rendimiento',
    viscosityGrades: 'Grados de viscosidad',
    code: 'Código',
  },
  about: {
    eyebrow: 'Distribuidor Autorizado · Tikiouine, Agadir',
    title: 'Quiénes Somos',
    heading: 'Distribuidor autorizado de aceites de motor en Marruecos',
    p1: 'Ubicado en Tikiouine, Agadir, STE BELHAJ SUD es el distribuidor autorizado en Marruecos de lubricantes automotrices que cumplen las normas internacionales API, ACEA, OEM y JASO.',
    p2: 'Mantenemos stock permanente de productos 100% auténticos adaptados al clima de Marruecos, largos recorridos y talleres profesionales.',
    bullets: [
      'Productos 100% auténticos de distribuidor autorizado',
      'Envases disponibles: 1L, 1.8L, 4L, 5L, 20L y 200L',
      'Trazabilidad unitaria por código de barras EAN-13',
    ],
  },
  contact: {
    eyebrow: 'DISTRIBUIDOR AUTORIZADO · AGADIR',
    title: 'Contacto y Ubicación',
    note: 'Visite nuestra tienda en Tikiouine o envíe su solicitud mediante el formulario.',
    whatsappBtn: 'WhatsApp - Contáctenos directamente',
    landlineBtn: 'Teléfono fijo - Llámenos',
  },
  order: {
    eyebrow: 'TRATAMIENTO DIRECTO',
    title: 'Solicitud de Productos',
    nameLabel: 'Nombre completo / Taller',
    phoneLabel: 'Teléfono',
    cityLabel: 'Ciudad',
    qtyLabel: 'Cantidad',
    productLabel: 'Producto',
    addressLabel: 'Dirección de entrega',
    addressPlaceholder: 'Barrio, calle, N°...',
    messageLabel: 'Mensaje',
    submitBtn: 'Enviar solicitud',
    cartTitle: 'Carrito de solicitud',
    cartNote: 'Los artículos del carrito se incluyen automáticamente en su solicitud.',
    cartEmpty: 'Ningún producto añadido todavía.',
    rateLabel: 'Tarifa',
    readyTitle: '¡Su solicitud está lista!',
    readySub: 'Haga clic abajo para enviar su solicitud por WhatsApp.',
    sendWhatsApp: 'Enviar por WhatsApp',
    errorName: 'Indique su nombre completo / taller.',
    errorPhone: 'Número de teléfono no válido.',
    removeItem: 'Eliminar',
  },
  scanner: {
    title: 'Verificación de Código',
    chooseOne: 'Elija solo una opción: foto O código.',
    option1Title: 'Opción 1 — Solo foto',
    takePhoto: 'Fotografiar el código',
    readingPhoto: 'Leyendo código...',
    or: 'O',
    option2Title: 'Opción 2 — Solo escribir código',
    codePlaceholder: 'Ej: MX240512A789',
    validate: 'Validar',
  },
  verify: {
    authenticTitle: 'Producto auténtico',
    scannedOn: 'Escaneado el',
    nonAuthenticTitle: 'Producto No Auténtico',
    nonAuthenticHeadline: 'Este producto no es un producto MOTORXIA OIL oficial.',
    nonAuthenticSub: 'Este código no existe en nuestro sistema.',
    warning: 'Advertencia: No utilice este producto, puede dañar su motor.',
    scannedCode: 'Código escaneado',
    rescan: 'Volver a escanear',
    rescanAnother: 'Escanear otro código',
    reportCounterfeit: 'Denunciar falsificación',
    whatsappHelp: 'Asistencia rápida de nuestro equipo',
    missingCode: 'No se detectó código QR',
    verifying: 'Verificando...',
    site2Error: 'Conexión sitio 2 no disponible',
    awaitingSite2: 'Esperando datos del sitio 2',
    awaitingSite2Sub: 'Escaneado — esperando Stebelhajesudd',
    site2ProductPlaceholder: 'Producto MOTORXIA OIL (Sitio 2)',
    specsTitle: 'Ficha técnica',
    showAll: 'Ver todo',
    collapse: 'Ocultar',
    viscosity: 'Viscosidad',
    norm: 'Norma',
    type: 'Tipo',
    application: 'Aplicación',
    downloadPdf: 'Descargar ficha completa (PDF)',
    priceLabel: 'Precio',
    verifiedStore: 'Punto de venta verificado',
    requestProductFr: 'Solicitar producto',
    requestProductAr: 'Direktbestellung',
    chatWhatsApp: 'Chatear en WhatsApp',
    quickReply: 'Respuesta rápida - Consejos y disponibilidad',
    authenticityTitle: 'Verificación de autenticidad',
    registeredMsg: 'Este producto está registrado en nuestra base.',
    reportIt: '¿Falsificación? Repórtelo.',
    awaitingFooterMsg: 'Esperando sitio 2 - Stebelhajesudd.',
    copyCodeTitle: 'Copiar código',
    codePrefix: 'Código:',
  },
  faq: {
    eyebrow: 'Respuestas rápidas',
    title: 'Preguntas frecuentes',
    subtitle: 'Todo lo que necesita saber sobre la elección de la viscosidad adecuada, el intervalo de cambio de aceite, la entrega y el pago.',
    items: [
      {
        q: '¿Cuál es la diferencia entre SAE 40 y 20W50?',
        a: 'SAE 40 es un aceite monogrado estable en caliente para motores antiguos, mientras que 20W50 es un aceite multigrado fluido en frío y espeso en caliente.',
      },
      {
        q: '¿Con qué frecuencia debo cambiar el aceite?',
        a: 'Cada 5.000 km para aceite mineral, 10.000 km para sintético, o cada 6 meses.',
      },
      {
        q: '¿Hacen envíos a todas las ciudades?',
        a: 'Sí, a todas las ciudades de Marruecos: 24-48h para Agadir, Marrakech y Casablanca, y 48-72h para otras ciudades.',
      },
      {
        q: '¿Cómo puedo pagar mi pedido?',
        a: 'Pago en efectivo al recibir tras revisión, o transferencia bancaria para mayoristas y distribuidores. Sin pago en línea.',
      },
    ],
  },
  footer: {
    desc: 'Distribuidor autorizado en Marruecos | Producción y envasado en Jordania.',
    linksTitle: 'Nuestros Productos',
    contactTitle: 'Contacto y Ubicación',
    location: 'Tikiouine, Agadir, Marruecos',
    slogan: 'La fuerza que protege tu motor',
  },
};

const DE: BaseTranslations = {
  nav: {
    home: 'Startseite',
    products: 'Produkte',
    about: 'Über uns',
    faq: 'FAQ',
    contact: 'Kontakt',
    scanner: 'Scanner',
    cart: 'Warenkorb',
    language: 'Sprache',
    menu: 'Menü',
    closeMenu: 'Menü schließen',
    viewCart: 'Warenkorb',
    addedToCart: 'in den Warenkorb gelegt',
  },
  common: {
    priceOnRequest: 'Preis auf Anfrage',
    backToHome: '← Zur Startseite',
    backToProducts: 'Zurück zu Produkten',
    viewAll: 'Alle ansehen',
    viewProduct: 'Produkt ansehen',
    productSheet: 'Datenblatt',
    addToCart: 'Hinzufügen',
    added: 'In den Warenkorb',
    requestQuote: 'Angebot anfragen',
    orderWhatsApp: 'Über WhatsApp bestellen',
    orderProducts: 'Produktanfrage',
    reset: 'Zurücksetzen',
    close: 'Schließen',
    copy: 'Kopieren',
    copied: 'Kopiert',
    all: 'Alle',
    available: 'Auf Lager',
    outOfStock: 'Nicht verfügbar',
    pending: 'Ausstehend',
    verified: 'VERIFIZIERT',
    directions: 'Route',
    openInMaps: 'In Maps öffnen',
    officialWebsite: 'Visita il sito ufficiale',
    hours: 'Mo - Sa: 08:30 - 18:30',
    address: 'Nr. 1207, Tikiouine, Agadir, Marokko',
    locationLabel: 'Tikiouine, Agadir, Marokko',
  },
  hero: {
    viewProduct: 'Produkt ansehen',
    ourProducts: 'Unsere Produkte',
    prevSlide: 'Vorherige Folie',
    nextSlide: 'Nächste Folie',
    countries: 'Autorisierter Händler',
    deliveryMorocco: 'Lieferung Marokko',
    slides: {
      '10w40': {
        badge: 'GANZJAHRESÖL',
        desc: 'Leichter Kaltstart und Kraftstoffersparnis.',
        features: ['Kaltstart-Schutz', 'Kraftstoffsparend', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'BELIEBT',
      },
      sae40: {
        badge: 'BESTSELLER',
        desc: 'Maximaler Schutz für Benzin- und Dieselmotoren.',
        features: ['Starker Verschleißschutz', 'Für heißes Klima', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'SEHR GEFRAGT',
      },
      '20w50': {
        badge: 'TOP-NACHFRAGE',
        desc: 'Hohe Temperaturleistung, ideal für Langstrecken.',
        features: ['Ältere Motoren & Taxis', 'Geringe Verdampfung', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'TOP-VERKAUF',
      },
    },
  },
  home: {
    fullRange: 'KOMPLETTES SORTIMENT',
    categoriesTitle: 'Produktkategorien',
    motorOilsLabel: 'UNSERE MOTORÖLE',
    popularTitle: 'Beliebte Viskositäten',
    popularSubtitle: 'Geprüfte Formeln für alle Motoren unter jeder Bedingung.',
    viewAllProducts: 'Alle Produkte ansehen',
    popularEmptyTitle: 'Beliebte Produkte erscheinen hier nach der Verbindung mit der Firmenwebsite',
    popularEmptySub: 'Warten auf Verbindung mit Website 2 - Stebelhajesudd',
    industrialStandards: 'INTERNATIONALE NORMEN',
    whyTitle: 'Warum MOTORXIA OIL',
    categories: {
      'huiles-moteur': { title: 'Motoröle', desc: 'SAE 40, 5W-30, 10W-40, 15W-40, 20W-50, HD50' },
      'huiles-boite': { title: 'Getriebeöle', desc: 'Schaltgetriebe & Achsen' },
      graisses: { title: 'Schmierfette', desc: 'MP3, EP2, EP3 Mehrzweck' },
      refroidissement: { title: 'Kühlmittel', desc: 'Überhitzungsschutz' },
      atf: { title: 'ATF', desc: 'Automatikgetriebe & DEX-VI' },
    },
    whyLeft: [
      '100 % Originalprodukt vom autorisierten Distributor.',
      'Immer auf Lager in Tikiouine, Agadir — ohne Wartezeit.',
      'Konstante garantierte Qualität — Normen API, OEM, ACEA, JASO.',
    ],
    whyRight: [
      'Großes Sortiment für PKW, LKW und Off-Road-Fahrzeuge.',
      'Geeignet für das Klima in Marokko: Schutz und Leistung auf langen Strecken.',
      'Faires Preis-Leistungs-Verhältnis bei hoher Qualität.',
    ],
    pillars: [
      { num: '01.', title: 'Qualität', desc: 'Zugelassene Formeln nach ACEA, API SN und Vorgaben der Fahrzeughersteller.' },
      { num: '02.', title: 'Schutz', desc: 'Starke Reduzierung von Verschleiß, Ablagerungen und Oxidation im Motor.' },
      { num: '03.', title: 'Leistung', desc: 'Stabile Viskosität vom Kaltstart bis zu langen Strecken.' },
      { num: '04.', title: 'Autorisierter Distributor in Marokko', desc: 'Autorisierter Vertrieb in Tikiouine, Agadir mit voller Rückverfolgbarkeit.' },
    ],
  },
  quality: {
    eyebrow: 'STE BELHAJ SUD Qualitätsversprechen',
    titlePrefix: 'Qualität',
    subtitle: 'Als autorisierter Distributor erfüllen alle MOTORXIA OIL Produkte 4 klare Garantien vor der Lieferung.',
    steps: [
      { title: 'Geprüfte Herkunft', desc: '100 % Originalprodukte nach internationalen API-, ACEA-, OEM- und JASO-Normen.' },
      { title: 'Echtheitsprüfung', desc: 'Verifizierung und Rückverfolgbarkeit über EAN-13-Barcode und QR-Code.' },
      { title: 'Saubere Lagerung', desc: 'Hermetische, saubere Lagerung in Tikiouine, Agadir geschützt vor Feuchtigkeit und Staub.' },
      { title: 'Schnelle Lieferung', desc: 'Schneller Versand nach Marrakesch, Casablanca, Rabat, Fès, Agadir und Tanger.' },
    ],
  },
  catalog: {
    eyebrow: 'OFFIZIELLER KATALOG',
    title: 'Unsere Produkte',
    subtitle: 'Entdecken Sie unser komplettes Sortiment an Premium-Motorölen',
    searchPlaceholder: 'Produkt suchen...',
    clearSearch: 'Löschen',
    viscosity: 'Viskosität',
    type: 'Typ',
    category: 'Kategorie',
    loading: 'Produkte werden geladen...',
    emptyTitle: 'Produkte werden hier nach der Verbindung mit der Firmenwebsite angezeigt',
    emptySub: 'Die Seite ist bereit und wartet auf Produkte von Website 2 - Stebelhajesudd',
    noResults: 'Keine Produkte für Ihre Suche gefunden.',
  },
  productDetail: {
    formats: 'Verfügbare Größen:',
    quantity: 'Menge',
    similarProducts: 'Ähnliche Produkte',
    performance: 'Leistung',
    viscosityGrades: 'Viskositätsklassen',
    code: 'Code',
  },
  about: {
    eyebrow: 'Autorisierter Distributor · Tikiouine, Agadir',
    title: 'Über uns',
    heading: 'Autorisierter Motoröl-Distributor in Marokko',
    p1: 'Mit Sitz in Tikiouine, Agadir, ist STE BELHAJ SUD der autorisierte Distributor in Marokko für Schmierstoffe nach internationalen API-, ACEA-, OEM- und JASO-Normen.',
    p2: 'Wir halten ein dauerhaftes Lager mit 100 % Originalprodukten bereit, abgestimmt auf das Klima Marokkos und lange Strecken.',
    bullets: [
      '100 % Originalprodukte vom autorisierten Distributor',
      'Gebindegrößen: 1L, 1.8L, 4L, 5L, 20L und 200L',
      'Einzelrückverfolgbarkeit per EAN-13-Barcode',
    ],
  },
  contact: {
    eyebrow: 'AUTORISIERTER DISTRIBUTOR · AGADIR',
    title: 'Kontakt & Standort',
    note: 'Besuchen Sie unser Geschäft in Tikiouine oder senden Sie Ihre Anfrage über das Formular.',
    whatsappBtn: 'WhatsApp - Direkt kontaktieren',
    landlineBtn: 'Festnetz - Rufen Sie uns an',
  },
  order: {
    eyebrow: 'DIREKTE BEARBEITUNG',
    title: 'Produktanfrage',
    nameLabel: 'Vollständiger Name / Werkstatt',
    phoneLabel: 'Telefon',
    cityLabel: 'Stadt',
    qtyLabel: 'Menge',
    productLabel: 'Produkt',
    addressLabel: 'Lieferadresse',
    addressPlaceholder: 'Viertel, Straße, Nr...',
    messageLabel: 'Nachricht',
    submitBtn: 'Anfrage senden',
    cartTitle: 'Anfragekorb',
    cartNote: 'Artikel im Warenkorb werden automatisch beigefügt.',
    cartEmpty: 'Noch keine Produkte hinzugefügt.',
    rateLabel: 'Preis',
    readyTitle: 'Ihre Anfrage ist bereit!',
    readySub: 'Klicken Sie unten, um direkt per WhatsApp zu senden.',
    sendWhatsApp: 'Per WhatsApp senden',
    errorName: 'Bitte geben Sie Ihren Namen / Ihre Werkstatt an.',
    errorPhone: 'Ungültige Telefonnummer.',
    removeItem: 'Entfernen',
  },
  scanner: {
    title: 'Produktcode-Prüfung',
    chooseOne: 'Wählen Sie nur eine Option: Foto ODER Code.',
    option1Title: 'Option 1 — Nur per Foto',
    takePhoto: 'Code fotografieren',
    readingPhoto: 'Code wird gelesen...',
    or: 'ODER',
    option2Title: 'Option 2 — Nur Code eingeben',
    codePlaceholder: 'z. B. MX240512A789',
    validate: 'Prüfen',
  },
  verify: {
    authenticTitle: 'Authentisches Produkt',
    scannedOn: 'Gescannt am',
    nonAuthenticTitle: 'Nicht authentisches Produkt',
    nonAuthenticHeadline: 'Dies ist kein offizielles MOTORXIA OIL Produkt.',
    nonAuthenticSub: 'Dieser Code existiert nicht in unserem System.',
    warning: 'Warnung: Dieses Produkt nicht verwenden, es kann Ihren Motor beschädigen.',
    scannedCode: 'Gescannter Code',
    rescan: 'Erneut scannen',
    rescanAnother: 'Anderen Code scannen',
    reportCounterfeit: 'Fälschung melden',
    whatsappHelp: 'Schnelle Hilfe durch unser Team',
    missingCode: 'Kein QR-Code erkannt',
    verifying: 'Überprüfung läuft...',
    site2Error: 'Verbindung zu Website 2 nicht verfügbar',
    awaitingSite2: 'Warten auf Daten von Website 2',
    awaitingSite2Sub: 'Gescannt — warten auf Stebelhajesudd',
    site2ProductPlaceholder: 'MOTORXIA OIL Produkt (Website 2)',
    specsTitle: 'Technisches Datenblatt',
    showAll: 'Alle ansehen',
    collapse: 'Weniger',
    viscosity: 'Viskosität',
    norm: 'Norm',
    type: 'Typ',
    application: 'Anwendung',
    downloadPdf: 'Datenblatt herunterladen (PDF)',
    priceLabel: 'Preis',
    verifiedStore: 'Verifizierter Händler',
    requestProductFr: 'Produkt anfragen',
    requestProductAr: 'Ordine diretto',
    chatWhatsApp: 'Auf WhatsApp chatten',
    quickReply: 'Schnelle Antwort - Beratung & Verfügbarkeit',
    authenticityTitle: 'Echtheitsprüfung',
    registeredMsg: 'Dieses Produkt ist in unserer Datenbank registriert.',
    reportIt: 'Fälschung? Melden Sie es.',
    awaitingFooterMsg: 'Warten auf Website 2 - Stebelhajesudd.',
    copyCodeTitle: 'Code kopieren',
    codePrefix: 'Code:',
  },
  faq: {
    eyebrow: 'Schnelle Antworten',
    title: 'Häufig gestellte Fragen',
    subtitle: 'Alles, was Sie über die richtige Viskosität, Ölwechselintervalle, Lieferung und Zahlung wissen müssen.',
    items: [
      {
        q: 'Was ist der Unterschied zwischen SAE 40 und 20W50?',
        a: 'SAE 40 ist ein wärmestabiles Einbereichsöl für ältere Motoren, während 20W50 ein Mehrbereichsöl ist, das kalt dünnflüssig und heiß dickflüssig bleibt.',
      },
      {
        q: 'Wie oft sollte ich das Öl wechseln?',
        a: 'Alle 5.000 km bei Mineralöl, 10.000 km bei Synthetiköl oder alle 6 Monate.',
      },
      {
        q: 'Liefern Sie in alle Städte in Marokko?',
        a: 'Ja, in alle Städte Marokkos: 24–48 Std. nach Agadir, Marrakesch und Casablanca, 48–72 Std. in andere Städte.',
      },
      {
        q: 'Wie kann ich meine Bestellung bezahlen?',
        a: 'Barzahlung bei Lieferung nach Kontrolle oder Banküberweisung für Großhandel und Händler. Keine Online-Zahlung.',
      },
    ],
  },
  footer: {
    desc: 'Autorisierter Distributor in Marokko | Produktion und Abfüllung in Jordanien.',
    linksTitle: 'Unsere Produkte',
    contactTitle: 'Kontakt & Standort',
    location: 'Tikiouine, Agadir, Marokko',
    slogan: 'Die Kraft, die Ihren Motor schützt',
  },
};

const IT: BaseTranslations = {
  nav: {
    home: 'Home',
    products: 'Prodotti',
    about: 'Chi siamo',
    faq: 'FAQ',
    contact: 'Contatti',
    scanner: 'Scanner',
    cart: 'Carrello',
    language: 'Lingua',
    menu: 'Menu',
    closeMenu: 'Chiudi menu',
    viewCart: 'Vedi carrello',
    addedToCart: 'aggiunto al carrello',
  },
  common: {
    priceOnRequest: 'Prezzo su richiesta',
    backToHome: '← Torna alla home',
    backToProducts: 'Torna ai prodotti',
    viewAll: 'Vedi tutto',
    viewProduct: 'Vedi Prodotto',
    productSheet: 'Scheda prodotto',
    addToCart: 'Aggiungi',
    added: 'Aggiungi al carrello',
    requestQuote: 'Richiedi Preventivo',
    orderWhatsApp: 'Ordina su WhatsApp',
    orderProducts: 'Richiesta Prodotti',
    reset: 'Reimposta',
    close: 'Chiudi',
    copy: 'Copia',
    copied: 'Copiato',
    all: 'Tutti',
    available: 'Disponibile',
    outOfStock: 'Esaurito',
    pending: 'In attesa',
    verified: 'VERIFICATO',
    directions: 'Indicazioni',
    openInMaps: 'Apri in Maps',
    officialWebsite: 'Visitar o site oficial',
    hours: 'Lun - Sab: 08:30 - 18:30',
    address: 'N°1207, Tikiouine, Agadir, Marocco',
    locationLabel: 'Tikiouine, Agadir, Marocco',
  },
  hero: {
    viewProduct: 'Vedi Prodotto',
    ourProducts: 'I Nostri Prodotti',
    prevSlide: 'Slide precedente',
    nextSlide: 'Slide successiva',
    countries: 'Distributore autorizzato',
    deliveryMorocco: 'Consegna Marocco',
    slides: {
      '10w40': {
        badge: 'QUATTRO STAGIONI',
        desc: 'Avviamento a freddo facile e risparmio di carburante.',
        features: ['Avviamento a freddo', 'Risparmio carburante', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'POPOLARE',
      },
      sae40: {
        badge: 'BEST SELLER',
        desc: 'Massima protezione per motori benzina e diesel.',
        features: ['Antiusura rinforzata', 'Per climi caldi', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'PIÙ RICHIESTO',
      },
      '20w50': {
        badge: 'ALTA RICHIESTA',
        desc: 'Prestazioni ad alte temperature, ideale lunghi viaggi.',
        features: ['Motori classici e taxi', 'Bassa evaporazione', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'TOP VENDITE',
      },
    },
  },
  home: {
    fullRange: 'GAMMA COMPLETA',
    categoriesTitle: 'Categorie di Prodotti',
    motorOilsLabel: 'I NOSTRI OLI MOTORE',
    popularTitle: 'Viscosità Popolari',
    popularSubtitle: 'Formulazioni testate per tutti i motori in ogni condizione.',
    viewAllProducts: 'Vedi tutti i prodotti',
    popularEmptyTitle: 'I prodotti popolari appariranno qui dopo la connessione al sito aziendale',
    popularEmptySub: 'In attesa di connessione con il sito 2 - Stebelhajesudd',
    industrialStandards: 'NORME INTERNAZIONALI',
    whyTitle: 'Perché MOTORXIA OIL',
    categories: {
      'huiles-moteur': { title: 'Oli Motore', desc: 'SAE 40, 5W-30, 10W-40, 15W-40, 20W-50, HD50' },
      'huiles-boite': { title: 'Oli Cambio', desc: 'Trasmissioni manuali e ponti' },
      graisses: { title: 'Grassi', desc: 'MP3, EP2, EP3 multiuso' },
      refroidissement: { title: 'Refrigerante', desc: 'Protezione antisurriscaldamento' },
      atf: { title: 'ATF', desc: 'Cambio automatico e DEX-VI' },
    },
    whyLeft: [
      'Prodotto 100% autentico da distributore autorizzato.',
      'Stock sempre disponibile a Tikiouine, Agadir, senza attese.',
      'Qualità costante garantita — Norme API, OEM, ACEA, JASO.',
    ],
    whyRight: [
      'Ampia gamma per auto, camion e veicoli Off-Road.',
      'Adatto al clima del Marocco: protezione e prestazioni sui lunghi viaggi.',
      'Prezzo giusto e alta qualità, il miglior rapporto qualità-prezzo.',
    ],
    pillars: [
      { num: '01.', title: 'Qualità', desc: 'Formulazioni approvate conformi alle norme ACEA, API SN e costruttori auto.' },
      { num: '02.', title: 'Protezione', desc: 'Forte riduzione di usura, depositi e ossidazione interna del motore.' },
      { num: '03.', title: 'Prestazioni', desc: 'Viscosità stabile dall’avviamento a freddo fino ai lunghi tragitti.' },
      { num: '04.', title: 'Distributore autorizzato in Marocco', desc: 'Distribuzione autorizzata a Tikiouine, Agadir con tracciabilità totale.' },
    ],
  },
  quality: {
    eyebrow: 'Impegno Qualità STE BELHAJ SUD',
    titlePrefix: 'Qualità',
    subtitle: 'Come distributore autorizzato, ogni prodotto MOTORXIA OIL garantisce 4 standard chiari prima della consegna.',
    steps: [
      { title: 'Origine Certificata', desc: 'Prodotti 100% originali conformi agli standard API, ACEA, OEM e JASO.' },
      { title: 'Verifica e Tracciabilità', desc: 'Verifica autenticità e tracciabilità unitaria tramite EAN-13 e codice QR.' },
      { title: 'Stoccaggio Pulito', desc: 'Stoccaggio ermetico e pulito a Tikiouine, Agadir al riparo da umidità e polvere.' },
      { title: 'Consegna Rapida', desc: 'Spedizione rapida verso Marrakech, Casablanca, Rabat, Fes, Agadir e Tangeri.' },
    ],
  },
  catalog: {
    eyebrow: 'CATALOGO UFFICIALE',
    title: 'I Nostri Prodotti',
    subtitle: 'Scopri la nostra gamma completa di oli motore premium',
    searchPlaceholder: 'Cerca un prodotto...',
    clearSearch: 'Cancella',
    viscosity: 'Viscosità',
    type: 'Tipo',
    category: 'Categoria',
    loading: 'Caricamento prodotti...',
    emptyTitle: 'I prodotti saranno mostrati qui dopo la connessione al sito aziendale',
    emptySub: 'La pagina è pronta in attesa dei prodotti del sito 2 - Stebelhajesudd',
    noResults: 'Nessun prodotto trovato per la ricerca.',
  },
  productDetail: {
    formats: 'Formati disponibili:',
    quantity: 'Quantità',
    similarProducts: 'Prodotti simili',
    performance: 'Prestazioni',
    viscosityGrades: 'Gradi di viscosità',
    code: 'Codice',
  },
  about: {
    eyebrow: 'Distributore Autorizzato · Tikiouine, Agadir',
    title: 'Chi Siamo',
    heading: 'Distributore autorizzato di oli motore in Marocco',
    p1: 'Con sede a Tikiouine, Agadir, STE BELHAJ SUD è il distributore autorizzato in Marocco di lubrificanti conformi agli standard internazionali API, ACEA, OEM e JASO.',
    p2: 'Manteniamo stock permanente di prodotti 100% autentici adatti al clima del Marocco e alle lunghe distanze.',
    bullets: [
      'Prodotti 100% autentici da distributore autorizzato',
      'Formati disponibili: 1L, 1.8L, 4L, 5L, 20L e 200L',
      'Tracciabilità unitaria con codice a barre EAN-13',
    ],
  },
  contact: {
    eyebrow: 'DISTRIBUTORE AUTORIZZATO · AGADIR',
    title: 'Contatti e Posizione',
    note: 'Visita il nostro negozio a Tikiouine o invia la richiesta tramite il modulo.',
    whatsappBtn: 'WhatsApp - Contattaci direttamente',
    landlineBtn: 'Numero fisso - Chiamaci',
  },
  order: {
    eyebrow: 'GESTIONE DIRETTA',
    title: 'Richiesta Prodotti',
    nameLabel: 'Nome completo / Officina',
    phoneLabel: 'Telefono',
    cityLabel: 'Città',
    qtyLabel: 'Quantità',
    productLabel: 'Prodotto',
    addressLabel: 'Indirizzo di consegna',
    addressPlaceholder: 'Quartiere, via, N°...',
    messageLabel: 'Messaggio',
    submitBtn: 'Invia richiesta',
    cartTitle: 'Carrello richiesta',
    cartNote: 'Gli articoli nel carrello sono inclusi automaticamente.',
    cartEmpty: 'Nessun prodotto aggiunto al momento.',
    rateLabel: 'Prezzo',
    readyTitle: 'La tua richiesta è pronta!',
    readySub: 'Clicca qui sotto per inviare la richiesta su WhatsApp.',
    sendWhatsApp: 'Invia su WhatsApp',
    errorName: 'Inserisci nome completo / officina.',
    errorPhone: 'Numero di telefono non valido.',
    removeItem: 'Rimuovi',
  },
  scanner: {
    title: 'Verifica Codice Prodotto',
    chooseOne: 'Scegli una sola opzione: foto O codice.',
    option1Title: 'Opzione 1 — Solo foto',
    takePhoto: 'Fotografa il codice',
    readingPhoto: 'Lettura codice...',
    or: 'O',
    option2Title: 'Opzione 2 — Solo inserimento codice',
    codePlaceholder: 'Es: MX240512A789',
    validate: 'Verifica',
  },
  verify: {
    authenticTitle: 'Prodotto autentico',
    scannedOn: 'Scansionato il',
    nonAuthenticTitle: 'Prodotto Non Autentico',
    nonAuthenticHeadline: 'Questo non è un prodotto MOTORXIA OIL ufficiale.',
    nonAuthenticSub: 'Questo codice non esiste nel nostro sistema.',
    warning: 'Attenzione: Non utilizzare questo prodotto, può danneggiare il motore.',
    scannedCode: 'Codice scansionato',
    rescan: 'Scansiona di nuovo',
    rescanAnother: 'Scansiona un altro codice',
    reportCounterfeit: 'Segnala contraffazione',
    whatsappHelp: 'Assistenza rapida dal nostro team',
    missingCode: 'Nessun codice QR rilevato',
    verifying: 'Verifica in corso...',
    site2Error: 'Connessione sito 2 non disponibile',
    awaitingSite2: 'In attesa dei dati dal sito 2',
    awaitingSite2Sub: 'Scansionato — in attesa di Stebelhajesudd',
    site2ProductPlaceholder: 'Prodotto MOTORXIA OIL (Sito 2)',
    specsTitle: 'Scheda tecnica',
    showAll: 'Vedi tutto',
    collapse: 'Riduci',
    viscosity: 'Viscosità',
    norm: 'Norma',
    type: 'Tipo',
    application: 'Applicazione',
    downloadPdf: 'Scarica scheda completa (PDF)',
    priceLabel: 'Prezzo',
    verifiedStore: 'Punto vendita verificato',
    requestProductFr: 'Richiedi prodotto',
    requestProductAr: 'Pedido direto',
    chatWhatsApp: 'Chatta su WhatsApp',
    quickReply: 'Risposta rapida - Consigli e disponibilità',
    authenticityTitle: 'Verifica autenticità',
    registeredMsg: 'Questo prodotto è registrato nel nostro database.',
    reportIt: 'Contraffazione? Segnalalo.',
    awaitingFooterMsg: 'In attesa del sito 2 - Stebelhajesudd.',
    copyCodeTitle: 'Copia codice',
    codePrefix: 'Codice:',
  },
  faq: {
    eyebrow: 'Risposte rapide',
    title: 'Domande frequenti',
    subtitle: 'Tutto quello che devi sapere sulla scelta della viscosità giusta, sugli intervalli di cambio olio, consegna e pagamento.',
    items: [
      {
        q: 'Qual è la differenza tra SAE 40 e 20W50?',
        a: 'SAE 40 è un olio monogrado stabile a caldo per motori più vecchi, mentre 20W50 è un olio multigrado fluido a freddo e denso a caldo.',
      },
      {
        q: 'Ogni quanto devo cambiare l’olio?',
        a: 'Ogni 5.000 km per olio minerale, 10.000 km per sintetico, oppure ogni 6 mesi.',
      },
      {
        q: 'Consegnate in tutte le città del Marocco?',
        a: 'Sì, in tutte le città del Marocco: 24-48 ore per Agadir, Marrakech e Casablanca, 48-72 ore per le altre città.',
      },
      {
        q: 'Come posso pagare il mio ordine?',
        a: 'In contanti alla consegna dopo il controllo, oppure tramite bonifico bancario per ingrosso e distributori. Nessun pagamento online.',
      },
    ],
  },
  footer: {
    desc: 'Distributore autorizzato in Marocco | Produzione e imbottigliamento in Giordania.',
    linksTitle: 'I Nostri Prodotti',
    contactTitle: 'Contatti e Posizione',
    location: 'Tikiouine, Agadir, Marocco',
    slogan: 'La potenza che protegge il tuo motore',
  },
};

const PT: BaseTranslations = {
  nav: {
    home: 'Início',
    products: 'Produtos',
    about: 'Sobre nós',
    faq: 'FAQ',
    contact: 'Contacto',
    scanner: 'Scanner',
    cart: 'Carrinho',
    language: 'Idioma',
    menu: 'Menu',
    closeMenu: 'Fechar menu',
    viewCart: 'Ver carrinho',
    addedToCart: 'adicionado ao carrinho',
  },
  common: {
    priceOnRequest: 'Preço sob consulta',
    backToHome: '← Voltar ao início',
    backToProducts: 'Voltar aos produtos',
    viewAll: 'Ver tudo',
    viewProduct: 'Ver Produto',
    productSheet: 'Ficha técnica',
    addToCart: 'Adicionar',
    added: 'Adicionar ao carrinho',
    requestQuote: 'Pedir Orçamento',
    orderWhatsApp: 'Encomendar via WhatsApp',
    orderProducts: 'Pedido de Produtos',
    reset: 'Repor',
    close: 'Fechar',
    copy: 'Copiar',
    copied: 'Copiado',
    all: 'Todos',
    available: 'Em stock',
    outOfStock: 'Esgotado',
    pending: 'Pendente',
    verified: 'VERIFICADO',
    directions: 'Direções',
    openInMaps: 'Abrir no Maps',
    officialWebsite: 'Resmi web sitesini ziyaret et',
    hours: 'Seg - Sáb: 08:30 - 18:30',
    address: 'N°1207, Tikiouine, Agadir, Marrocos',
    locationLabel: 'Tikiouine, Agadir, Marrocos',
  },
  hero: {
    viewProduct: 'Ver Produto',
    ourProducts: 'Os Nossos Produtos',
    prevSlide: 'Slide anterior',
    nextSlide: 'Próximo slide',
    countries: 'Distribuidor autorizado',
    deliveryMorocco: 'Entrega Marrocos',
    slides: {
      '10w40': {
        badge: 'TODO O ANO',
        desc: 'Arranque fácil a frio e economia de combustível.',
        features: ['Arranque a frio', 'Economia combustível', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'POPULAR',
      },
      sae40: {
        badge: 'BEST SELLER',
        desc: 'Proteção máxima para motores gasolina e diesel.',
        features: ['Antidesgaste reforçado', 'Ideal clima quente', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'MAIS PROCURADO',
      },
      '20w50': {
        badge: 'ALTA PROCURA',
        desc: 'Desempenho a alta temperatura, ideal longas viagens.',
        features: ['Motores clássicos e táxis', 'Baixa evaporação', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'TOP VENDAS',
      },
    },
  },
  home: {
    fullRange: 'GAMA COMPLETA',
    categoriesTitle: 'Categorias de Produtos',
    motorOilsLabel: 'OS NOSSOS ÓLEOS',
    popularTitle: 'Viscosidades Populares',
    popularSubtitle: 'Formulações testadas para todos os motores em qualquer condição.',
    viewAllProducts: 'Ver todos os produtos',
    popularEmptyTitle: 'Os produtos populares serão apresentados aqui após ligação ao site da empresa',
    popularEmptySub: 'A aguardar ligação ao site 2 - Stebelhajesudd',
    industrialStandards: 'NORMAS INTERNACIONAIS',
    whyTitle: 'Porquê MOTORXIA OIL',
    categories: {
      'huiles-moteur': { title: 'Óleos de Motor', desc: 'SAE 40, 5W-30, 10W-40, 15W-40, 20W-50, HD50' },
      'huiles-boite': { title: 'Óleos de Caixa', desc: 'Transmissões manuais e eixos' },
      graisses: { title: 'Massas Lubrificantes', desc: 'MP3, EP2, EP3 multiusos' },
      refroidissement: { title: 'Líquido Refrigeração', desc: 'Proteção contra sobreaquecimento' },
      atf: { title: 'ATF', desc: 'Transmissão automática e DEX-VI' },
    },
    whyLeft: [
      'Produto 100% autêntico de distribuidor autorizado.',
      'Stock sempre disponível em Tikiouine, Agadir, sem espera.',
      'Qualidade constante garantida — Normas API, OEM, ACEA, JASO.',
    ],
    whyRight: [
      'Vasta gama para carros, camiões e veículos Off-Road.',
      'Adequado ao clima de Marrocos: proteção e desempenho em longas viagens.',
      'Preço justo e alta qualidade, a melhor relação qualidade-preço.',
    ],
    pillars: [
      { num: '01.', title: 'Qualidade', desc: 'Formulações licenciadas conformes com ACEA, API SN e construtores automóveis.' },
      { num: '02.', title: 'Proteção', desc: 'Forte redução do desgaste, depósitos e oxidação interna do motor.' },
      { num: '03.', title: 'Desempenho', desc: 'Viscosidade estável desde o arranque a frio até longas viagens.' },
      { num: '04.', title: 'Distribuidor autorizado em Marrocos', desc: 'Distribuição autorizada em Tikiouine, Agadir com rastreabilidade total.' },
    ],
  },
  quality: {
    eyebrow: 'Compromisso de Qualidade STE BELHAJ SUD',
    titlePrefix: 'Qualidade',
    subtitle: 'Como distribuidor autorizado, cada produto MOTORXIA OIL assegura 4 garantias antes da entrega.',
    steps: [
      { title: 'Origem Certificada', desc: 'Produtos 100% originais conformes com as normas API, ACEA, OEM e JASO.' },
      { title: 'Verificação e Rastreabilidade', desc: 'Controlo de autenticidade e rastreabilidade por EAN-13 e código QR.' },
      { title: 'Armazenamento Limpo', desc: 'Armazenamento hermético e limpo em Tikiouine, Agadir ao abrigo de humidade e poeira.' },
      { title: 'Entrega Rápida', desc: 'Envio rápido e seguro para Marraquexe, Casablanca, Rabat, Fez, Agadir e Tânger.' },
    ],
  },
  catalog: {
    eyebrow: 'CATÁLOGO OFICIAL',
    title: 'Os Nossos Produtos',
    subtitle: 'Descubra a nossa gama completa de óleos de motor premium',
    searchPlaceholder: 'Pesquisar produto...',
    clearSearch: 'Limpar',
    viscosity: 'Viscosidade',
    type: 'Tipo',
    category: 'Categoria',
    loading: 'A carregar produtos...',
    emptyTitle: 'Os produtos serão exibidos aqui após ligação ao site da empresa',
    emptySub: 'A página está pronta à espera dos produtos do site 2 - Stebelhajesudd',
    noResults: 'Nenhum produto encontrado para a sua pesquisa.',
  },
  productDetail: {
    formats: 'Formatos disponíveis:',
    quantity: 'Quantidade',
    similarProducts: 'Produtos semelhantes',
    performance: 'Desempenho',
    viscosityGrades: 'Graus de viscosidade',
    code: 'Código',
  },
  about: {
    eyebrow: 'Distribuidor Autorizado · Tikiouine, Agadir',
    title: 'Quem Somos',
    heading: 'Distribuidor autorizado de óleos de motor em Marrocos',
    p1: 'Localizada em Tikiouine, Agadir, a STE BELHAJ SUD é o distribuidor autorizado em Marrocos de lubrificantes automóveis segundo as normas internacionais API, ACEA, OEM e JASO.',
    p2: 'Dispomos de stock permanente de produtos 100% autênticos adaptados ao clima de Marrocos e a longos percursos.',
    bullets: [
      'Produtos 100% autênticos de distribuidor autorizado',
      'Embalagens disponíveis: 1L, 1.8L, 4L, 5L, 20L e 200L',
      'Rastreabilidade unitária por código de barras EAN-13',
    ],
  },
  contact: {
    eyebrow: 'DISTRIBUIDOR AUTORIZADO · AGADIR',
    title: 'Contacto e Localização',
    note: 'Visite a nossa loja em Tikiouine ou envie o seu pedido através do formulário.',
    whatsappBtn: 'WhatsApp - Contacte-nos diretamente',
    landlineBtn: 'Número fixo - Ligue-nos',
  },
  order: {
    eyebrow: 'TRATAMENTO DIRETO',
    title: 'Pedido de Produtos',
    nameLabel: 'Nome completo / Oficina',
    phoneLabel: 'Telefone',
    cityLabel: 'Cidade',
    qtyLabel: 'Quantidade',
    productLabel: 'Produto',
    addressLabel: 'Morada de entrega',
    addressPlaceholder: 'Bairro, rua, N°...',
    messageLabel: 'Mensagem',
    submitBtn: 'Enviar pedido',
    cartTitle: 'Carrinho de pedido',
    cartNote: 'Os artigos no carrinho são incluídos automaticamente.',
    cartEmpty: 'Nenhum produto adicionado de momento.',
    rateLabel: 'Preço',
    readyTitle: 'O seu pedido está pronto!',
    readySub: 'Clique abaixo para enviar diretamente no WhatsApp.',
    sendWhatsApp: 'Enviar no WhatsApp',
    errorName: 'Indique o seu nome completo / oficina.',
    errorPhone: 'Número de telefone inválido.',
    removeItem: 'Remover',
  },
  scanner: {
    title: 'Verificação de Código',
    chooseOne: 'Escolha apenas uma opção: foto OU código.',
    option1Title: 'Opção 1 — Apenas por foto',
    takePhoto: 'Fotografar o código',
    readingPhoto: 'A ler código...',
    or: 'OU',
    option2Title: 'Opção 2 — Apenas inserir código',
    codePlaceholder: 'Ex: MX240512A789',
    validate: 'Validar',
  },
  verify: {
    authenticTitle: 'Produto autêntico',
    scannedOn: 'Digitalizado em',
    nonAuthenticTitle: 'Produto Não Autêntico',
    nonAuthenticHeadline: 'Este não é um produto MOTORXIA OIL oficial.',
    nonAuthenticSub: 'Este código não existe no nosso sistema.',
    warning: 'Aviso: Não utilize este produto, pode danificar o motor.',
    scannedCode: 'Código digitalizado',
    rescan: 'Digitalizar novamente',
    rescanAnother: 'Digitalizar outro código',
    reportCounterfeit: 'Denunciar contrafação',
    whatsappHelp: 'Assistência rápida da nossa equipa',
    missingCode: 'Nenhum código QR detetado',
    verifying: 'A verificar...',
    site2Error: 'Ligação ao site 2 indisponível',
    awaitingSite2: 'A aguardar dados do site 2',
    awaitingSite2Sub: 'Digitalizado — a aguardar Stebelhajesudd',
    site2ProductPlaceholder: 'Produto MOTORXIA OIL (Site 2)',
    specsTitle: 'Ficha técnica',
    showAll: 'Ver tudo',
    collapse: 'Recolher',
    viscosity: 'Viscosidade',
    norm: 'Norma',
    type: 'Tipo',
    application: 'Aplicação',
    downloadPdf: 'Descarregar ficha completa (PDF)',
    priceLabel: 'Preço',
    verifiedStore: 'Ponto de venda verificado',
    requestProductFr: 'Pedir produto',
    requestProductAr: 'Doğrudan sipariş',
    chatWhatsApp: 'Conversar no WhatsApp',
    quickReply: 'Resposta rápida - Conselhos e disponibilidade',
    authenticityTitle: 'Verificação de autenticidade',
    registeredMsg: 'Este produto está registado na nossa base.',
    reportIt: 'Contrafação? Denuncie.',
    awaitingFooterMsg: 'A aguardar site 2 - Stebelhajesudd.',
    copyCodeTitle: 'Copiar código',
    codePrefix: 'Código:',
  },
  faq: {
    eyebrow: 'Respostas rápidas',
    title: 'Perguntas frequentes',
    subtitle: 'Tudo o que precisa saber sobre a escolha da viscosidade certa, intervalos de troca de óleo, entrega e pagamento.',
    items: [
      {
        q: 'Qual é a diferença entre SAE 40 e 20W50?',
        a: 'SAE 40 é um óleo monogrado estável a quente para motores antigos, enquanto 20W50 é um óleo multigrado fluido a frio e espesso a quente.',
      },
      {
        q: 'Com que frequência devo mudar o óleo?',
        a: '5.000 km para óleo mineral, 10.000 km para sintético, ou a cada 6 meses.',
      },
      {
        q: 'Fazem entregas em todas as cidades?',
        a: 'Sim, em todas as cidades de Marrocos: 24-48h para Agadir, Marraquexe e Casablanca, e 48-72h para outras cidades.',
      },
      {
        q: 'Como posso pagar a minha encomenda?',
        a: 'Em dinheiro na entrega após verificação, ou por transferência bancária para compras por grosso e distribuidores. Sem pagamento online.',
      },
    ],
  },
  footer: {
    desc: 'Distribuidor autorizado em Marrocos | Produção e engarrafamento na Jordânia.',
    linksTitle: 'Os Nossos Produtos',
    contactTitle: 'Contacto e Localização',
    location: 'Tikiouine, Agadir, Marrocos',
    slogan: 'A força que protege o seu motor',
  },
};

const TR: BaseTranslations = {
  nav: {
    home: 'Ana Sayfa',
    products: 'Ürünlerimiz',
    about: 'Hakkımızda',
    faq: 'SSS',
    contact: 'İletişim',
    scanner: 'Tarayıcı',
    cart: 'Sepet',
    language: 'Dil',
    menu: 'Menü',
    closeMenu: 'Menüyü kapat',
    viewCart: 'Sepeti gör',
    addedToCart: 'sepete eklendi',
  },
  common: {
    priceOnRequest: 'Fiyat sorunuz',
    backToHome: '← Ana sayfaya dön',
    backToProducts: 'Ürünlere dön',
    viewAll: 'Tümünü gör',
    viewProduct: 'Ürünü İncele',
    productSheet: 'Ürün kartı',
    addToCart: 'Ekle',
    added: 'Sepete ekle',
    requestQuote: 'Teklif İste',
    orderWhatsApp: 'WhatsApp ile Sipariş',
    orderProducts: 'Ürün Talebi',
    reset: 'Sıfırla',
    close: 'Kapat',
    copy: 'Kopyala',
    copied: 'Kopyalandı',
    all: 'Tümü',
    available: 'Stokta',
    outOfStock: 'Tükendi',
    pending: 'Beklemede',
    verified: 'DOĞRULANDI',
    directions: 'Yol tarifi',
    openInMaps: 'Haritada aç',
    officialWebsite: 'Visit Official Website',
    hours: 'Pzt - Cmt: 08:30 - 18:30',
    address: 'No: 1207, Tikiouine, Agadir, Fas',
    locationLabel: 'Tikiouine, Agadir, Fas',
  },
  hero: {
    viewProduct: 'Ürünü İncele',
    ourProducts: 'Ürünlerimiz',
    prevSlide: 'Önceki slayt',
    nextSlide: 'Sonraki slayt',
    countries: 'Yetkili Distribütör',
    deliveryMorocco: 'Fas İçi Teslimat',
    slides: {
      '10w40': {
        badge: 'DÖRT MEVSİM',
        desc: 'Kolay soğuk çalıştırma ve yakıt tasarrufu.',
        features: ['Soğukta kolay çalışma', 'Yakıt tasarrufu', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'POPÜLER',
      },
      sae40: {
        badge: 'EN ÇOK SATAN',
        desc: 'Benzinli ve dizel motorlar için maksimum koruma.',
        features: ['Güçlü aşınma koruması', 'Sıcak iklimler için ideal', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'EN ÇOK TALEP',
      },
      '20w50': {
        badge: 'YÜKSEK TALEP',
        desc: 'Yüksek sıcaklık performansı, uzun yollar için ideal.',
        features: ['Klasik motorlar ve taksiler', 'Düşük buharlaşma', '1L · 1.8L · 4L · 5L · 200L'],
        promo: 'ÇOK SATAN',
      },
    },
  },
  home: {
    fullRange: 'TAM ÜRÜN YELPAZESİ',
    categoriesTitle: 'Ürün Kategorileri',
    motorOilsLabel: 'MOTOR YAĞLARIMIZ',
    popularTitle: 'Popüler Viskoziteler',
    popularSubtitle: 'Her koşulda tüm motorlarınız için test edilmiş formüller.',
    viewAllProducts: 'Tüm ürünleri gör',
    popularEmptyTitle: 'Popüler ürünler şirket web sitesine bağlandıktan sonra burada görünecektir',
    popularEmptySub: 'Site 2 - Stebelhajesudd bağlantısı bekleniyor',
    industrialStandards: 'ULUSLARARASI STANDARTLAR',
    whyTitle: 'Neden MOTORXIA OIL',
    categories: {
      'huiles-moteur': { title: 'Motor Yağları', desc: 'SAE 40, 5W-30, 10W-40, 15W-40, 20W-50, HD50' },
      'huiles-boite': { title: 'Şanzıman Yağları', desc: 'Manuel şanzıman ve akslar' },
      graisses: { title: 'Gres Yağları', desc: 'MP3, EP2, EP3 çok amaçlı' },
      refroidissement: { title: 'Soğutma Sıvısı', desc: 'Aşırı ısınma koruması' },
      atf: { title: 'ATF', desc: 'Otomatik şanzıman ve DEX-VI' },
    },
    whyLeft: [
      'Yetkili distribütörden %100 orijinal ürün.',
      'Tikiouine, Agadir’de her zaman stokta, beklemeden.',
      'Garantili tutarlı kalite — API, OEM, ACEA, JASO standartları.',
    ],
    whyRight: [
      'Binek araçlar, kamyonlar ve Off-Road araçlar için geniş yelpaze.',
      'Fas iklimine uygun: sıcak hava ve uzun yollarda üstün koruma.',
      'Uygun fiyat ve yüksek kalite, en iyi fiyat-performans dengesi.',
    ],
    pillars: [
      { num: '01.', title: 'Kalite', desc: 'ACEA, API SN ve araç üreticilerinin standartlarına uygun lisanslı formüller.' },
      { num: '02.', title: 'Koruma', desc: 'Motor içinde aşınma, tortu ve oksidasyonda güçlü azalma.' },
      { num: '03.', title: 'Performans', desc: 'Soğuk çalıştırmadan uzun yola kadar stabil viskozite.' },
      { num: '04.', title: 'Fas’ta Yetkili Distribütör', desc: 'Tikiouine, Agadir’de tam izlenebilirlikle yetkili dağıtım.' },
    ],
  },
  quality: {
    eyebrow: 'STE BELHAJ SUD Kalite Taahhüdü',
    titlePrefix: 'Kalite',
    subtitle: 'Yetkili distribütör olarak her MOTORXIA OIL ürünü teslimattan önce 4 net güvence sunar.',
    steps: [
      { title: 'Sertifikalı Kaynak', desc: 'API, ACEA, OEM ve JASO standartlarına uygun %100 orijinal ürünler.' },
      { title: 'Doğrulama ve İzlenebilirlik', desc: 'EAN-13 barkod ve QR kod ile orijinallik kontrolü ve takip.' },
      { title: 'Temiz Depolama', desc: 'Tikiouine, Agadir’de nem ve tozdan korunan kapalı ve temiz depolama.' },
      { title: 'Hızlı Teslimat', desc: 'Marakeş, Kazablanka, Rabat, Fes, Agadir ve Tanca’ya hızlı gönderim.' },
    ],
  },
  catalog: {
    eyebrow: 'RESMİ KATALOG',
    title: 'Ürünlerimiz',
    subtitle: 'Premium motor yağları serimizi keşfedin',
    searchPlaceholder: 'Ürün ara...',
    clearSearch: 'Temizle',
    viscosity: 'Viskozite',
    type: 'Tür',
    category: 'Kategori',
    loading: 'Ürünler yükleniyor...',
    emptyTitle: 'Ürünler şirket web sitesine bağlandıktan sonra burada görüntülenecektir',
    emptySub: 'Sayfa hazır, site 2 - Stebelhajesudd ürünleri bekleniyor',
    noResults: 'Aramanıza uygun ürün bulunamadı.',
  },
  productDetail: {
    formats: 'Mevcut boyutlar:',
    quantity: 'Adet',
    similarProducts: 'Benzer ürünler',
    performance: 'Performans',
    viscosityGrades: 'Viskozite sınıfları',
    code: 'Kod',
  },
  about: {
    eyebrow: 'Yetkili Distribütör · Tikiouine, Agadir',
    title: 'Hakkımızda',
    heading: 'Fas’ta yetkili motor yağı distribütörü',
    p1: 'Tikiouine, Agadir merkezli STE BELHAJ SUD, API, ACEA, OEM ve JASO uluslararası standartlarına uygun otomotiv yağlarının Fas’taki yetkili distribütörüdür.',
    p2: 'Fas iklimine ve uzun yollara uygun %100 orijinal ürünleri sürekli stokta bulunduruyoruz.',
    bullets: [
      'Yetkili distribütörden %100 orijinal ürünler',
      'Mevcut boyutlar: 1L, 1.8L, 4L, 5L, 20L ve 200L',
      'EAN-13 barkod ile tekil izlenebilirlik',
    ],
  },
  contact: {
    eyebrow: 'YETKİLİ DİSTRİBÜTÖR · AGADİR',
    title: 'İletişim ve Konum',
    note: 'Tikiouine’deki mağazamızı ziyaret edin veya form üzerinden talebinizi iletin.',
    whatsappBtn: 'WhatsApp - Bize doğrudan ulaşın',
    landlineBtn: 'Sabit hat - Bizi arayın',
  },
  order: {
    eyebrow: 'DOĞRUDAN İŞLEM',
    title: 'Ürün Talebi',
    nameLabel: 'Ad Soyad / Servis',
    phoneLabel: 'Telefon',
    cityLabel: 'Şehir',
    qtyLabel: 'Adet',
    productLabel: 'Ürün',
    addressLabel: 'Teslimat adresi',
    addressPlaceholder: 'Mahalle, cadde, no...',
    messageLabel: 'Mesaj',
    submitBtn: 'Talep gönder',
    cartTitle: 'Talep sepeti',
    cartNote: 'Sepetteki ürünler talebinize otomatik olarak eklenir.',
    cartEmpty: 'Henüz ürün eklenmedi.',
    rateLabel: 'Fiyat',
    readyTitle: 'Talebiniz hazır!',
    readySub: 'Doğrudan WhatsApp üzerinden göndermek için aşağıya tıklayın.',
    sendWhatsApp: 'WhatsApp ile gönder',
    errorName: 'Lütfen adınızı / servisinizi girin.',
    errorPhone: 'Geçersiz telefon numarası.',
    removeItem: 'Kaldır',
  },
  scanner: {
    title: 'Ürün Kodu Doğrulama',
    chooseOne: 'Yalnızca bir seçenek seçin: fotoğraf VEYA kod.',
    option1Title: 'Seçenek 1 — Sadece fotoğraf',
    takePhoto: 'Kodu fotoğrafla',
    readingPhoto: 'Kod okunuyor...',
    or: 'VEYA',
    option2Title: 'Seçenek 2 — Sadece kod girişi',
    codePlaceholder: 'Örn: MX240512A789',
    validate: 'Doğrula',
  },
  verify: {
    authenticTitle: 'Orijinal ürün',
    scannedOn: 'Tarandı:',
    nonAuthenticTitle: 'Orijinal Olmayan Ürün',
    nonAuthenticHeadline: 'Bu resmi bir MOTORXIA OIL ürünü değildir.',
    nonAuthenticSub: 'Bu kod sistemimizde bulunmamaktadır.',
    warning: 'Uyarı: Bu ürünü kullanmayın, motorunuza zarar verebilir.',
    scannedCode: 'Taranan kod',
    rescan: 'Tekrar tara',
    rescanAnother: 'Başka kod tara',
    reportCounterfeit: 'Sahte ürün bildir',
    whatsappHelp: 'Ekibimizden hızlı destek',
    missingCode: 'QR kod algılanmadı',
    verifying: 'Doğrulanıyor...',
    site2Error: 'Site 2 bağlantısı kullanılamıyor',
    awaitingSite2: 'Site 2 verileri bekleniyor',
    awaitingSite2Sub: 'Tarandı — Stebelhajesudd bekleniyor',
    site2ProductPlaceholder: 'MOTORXIA OIL Ürünü (Site 2)',
    specsTitle: 'Teknik föy',
    showAll: 'Tümünü gör',
    collapse: 'Daralt',
    viscosity: 'Viskozite',
    norm: 'Standart',
    type: 'Tür',
    application: 'Uygulama',
    downloadPdf: 'Tam föyü indir (PDF)',
    priceLabel: 'Fiyat',
    verifiedStore: 'Onaylı satış noktası',
    requestProductFr: 'Ürün talep et',
    requestProductAr: 'طلب المنتوج',
    chatWhatsApp: 'WhatsApp ile yazış',
    quickReply: 'Hızlı yanıt - Danışmanlık ve stok',
    authenticityTitle: 'Orijinallik doğrulaması',
    registeredMsg: 'Bu ürün veritabanımızda kayıtlıdır.',
    reportIt: 'Sahte mi? Bildirin.',
    awaitingFooterMsg: 'Site 2 bekleniyor - Stebelhajesudd.',
    copyCodeTitle: 'Kodu kopyala',
    codePrefix: 'Kod:',
  },
  faq: {
    eyebrow: 'Hızlı yanıtlar',
    title: 'Sıkça sorulan sorular',
    subtitle: 'Doğru viskozite seçimi, yağ değişim süresi, teslimat ve ödeme hakkında bilmeniz gereken her şey.',
    items: [
      {
        q: 'SAE 40 ve 20W50 arasındaki fark nedir?',
        a: 'SAE 40 eski motorlar için sıcakta stabil tek dereceli (monograde) bir yağdır; 20W50 ise soğukta akışkan, sıcakta yoğun çok dereceli (multigrade) bir yağdır.',
      },
      {
        q: 'Motor yağını ne sıklıkla değiştirmeliyim?',
        a: 'Mineral yağ için 5.000 km, sentetik yağ için 10.000 km veya 6 ayda bir.',
      },
      {
        q: 'Fas’ın tüm şehirlerine teslimat yapıyor musunuz?',
        a: 'Evet, Fas’ın tüm şehirlerine: Agadir, Marakeş ve Kazablanka için 24-48 saat, diğer şehirler için 48-72 saat.',
      },
      {
        q: 'Siparişimi nasıl ödeyebilirim?',
        a: 'Kontrol sonrası kapıda nakit ödeme veya toptan ve bayiler için banka havalesi. Çevrimiçi ödeme yoktur.',
      },
    ],
  },
  footer: {
    desc: 'Fas’ta yetkili distribütör | Üretim ve dolum Ürdün’de.',
    linksTitle: 'Ürünlerimiz',
    contactTitle: 'İletişim ve Konum',
    location: 'Tikiouine, Agadir, Fas',
    slogan: 'Motorunuzu koruyan güç',
  },
};

type BaseTranslations = Omit<SiteTranslations, 'footer' | 'pwa' | 'extra'> & {
  footer: Omit<SiteTranslations['footer'], 'rights'>;
};

const FR_EXTRA: Pick<SiteTranslations, 'pwa' | 'extra'> & { footerRights: string } = {
  footerRights: 'Tous droits réservés',
  pwa: {
    installBtn: "Installer l'application",
    installShort: 'Installer',
    guideTitle: "Installer l'application",
    guideSub: 'STE BELHAJ SUD — Accès rapide sur PC et mobile',
    iosTitle: 'Sur iPhone / iPad (Safari)',
    iosStep1: 'Appuyez sur le bouton Partager en bas de votre navigateur.',
    iosStep2: 'Faites défiler et sélectionnez « Sur l’écran d’accueil ».',
    iosStep3: 'Appuyez sur « Ajouter » en haut à droite pour installer l’icône.',
    androidTitle: 'Sur Android (Chrome)',
    androidStep: 'Appuyez sur le menu ⋮ en haut à droite, puis sélectionnez « Installer l’application » ou « Ajouter à l’écran d’accueil ».',
    desktopTitle: 'Sur PC / Mac (Chrome ou Edge)',
    desktopStep: 'Cliquez sur l’icône d’installation dans la barre d’adresse en haut à droite, puis confirmez « Installer ».',
    offline: 'Mode hors ligne — contenu mis en cache',
  },
  extra: {
    brandOilSubtitle: 'Huiles moteur',
    metaTitle: 'MOTORXIA OIL — La puissance qui protège votre moteur',
    whatsappGreeting: 'Salam STE BELHAJ SUD, je souhaite des informations sur vos huiles moteur.',
    whatsappOrderTemplate: 'Je souhaite commander',
    whatsappHeroOrder: 'je souhaite commander MOTORXIA OIL',
    whatsappContactTitle: 'Nouveau Message — STE BELHAJ SUD',
    whatsappLabelName: 'Nom',
    whatsappLabelEmail: 'Email',
    whatsappLabelSubject: 'Sujet',
    whatsappLabelMessage: 'Message',
    whatsappVerifyChecked: "j'ai vérifié le produit",
    whatsappVerifyCode: 'Code',
    whatsappVerifyGeneric: "je souhaite vérifier l'authenticité d'un produit MOTORXIA OIL.",
    whatsappReportFake: 'je souhaite SIGNALER UNE CONTREFAÇON détectée lors du scan QR.',
    mapTitle: 'Carte Tikiouine, Agadir, Maroc',
    promoTags: {
      'N°1 Vente': 'N°1 Vente',
      Nouveau: 'Nouveau',
      Populaire: 'Populaire',
      Classique: 'Classique',
    },
    typeLabels: {
      Synthétique: 'Synthétique',
      'Semi-Synthétique': 'Semi-Synthétique',
      Minérale: 'Minérale',
      Essence: 'Essence',
      Diesel: 'Diesel',
      Moto: 'Moto',
      Transmission: 'Transmission',
      Graisse: 'Graisse',
    },
    contactForm: {
      formTitle: 'Envoyer un Message',
      namePlaceholder: 'Nom',
      emailPlaceholder: 'Email',
      subjectPlaceholder: 'Sujet',
      messagePlaceholder: 'Message',
      sendBtn: 'Envoyer',
      infoTitle: 'Contact',
      addressTitle: 'ADRESSE',
      phoneTitle: 'TÉLÉPHONE',
      emailTitle: 'EMAIL',
      sentTitle: 'Message prêt sur WhatsApp',
      sentSub: 'Si WhatsApp ne s’est pas ouvert automatiquement, cliquez ci-dessous pour envoyer votre message.',
      openWaBtn: 'Ouvrir WhatsApp',
      newMsgBtn: 'Nouveau message',
      errName: 'Veuillez saisir votre nom.',
      errMessage: 'Veuillez écrire votre message.',
    },
    orderForm: {
      editProduct: 'Modifier le produit',
      addProduct: 'Ajouter un produit',
      cancel: 'Annuler',
      sizeLabel: 'Taille / Volume',
      sizeSelectedPrefix: 'Taille',
      chooseSize: 'Choisir Taille / Volume',
      qtyUnitHint: 'nombre de bidons',
      qtyDecrease: 'Diminuer la quantité',
      qtyIncrease: 'Augmenter la quantité',
      unitOne: 'bidon',
      unitMany: 'bidons',
      updateBtn: 'Mettre à jour ce produit',
      saveBtn: 'Enregistrer ce produit',
      savedTitle: 'Produits enregistrés',
      itemOne: 'produit',
      itemMany: 'produits',
      emptySaved: 'Aucun produit enregistré. Choisissez un produit, une taille et cliquez sur « Enregistrer ce produit ».',
      colProduct: 'Produit',
      colSize: 'Taille',
      colQty: 'Quantité',
      colActions: 'Actions',
      editAction: 'Modifier',
      deleteAction: 'Supprimer',
      errSize: 'Veuillez sélectionner une Taille / Volume (1L, 1.8L, 4L, 5L, 20L ou 200L).',
      errEmptyOrder: 'Veuillez enregistrer au moins un produit ou en ajouter au panier avant d’envoyer la demande.',
      sendWhatsAppBtn: 'Envoyer la demande sur WhatsApp',
      thanksTitle: 'Merci !',
      thanksBody: 'Merci ! Votre demande a été envoyée avec succès. Notre équipe vous contactera très vite sur WhatsApp pour confirmer votre commande. Merci pour votre confiance — STE BELHAJ SUD',
      openWaAgain: 'Ouvrir WhatsApp à nouveau',
      waGreeting: 'Bonjour',
      waNewOrder: 'Nouvelle commande :',
      waLabelSize: 'Taille',
      waLabelQty: 'Quantité',
      waLabelName: 'Nom',
      waLabelPhone: 'Téléphone',
      waLabelCity: 'Ville',
      waLabelAddress: 'Adresse',
      waLabelMessage: 'Message',
      waClosing: 'Merci de confirmer la disponibilité et le prix.',
      waRegards: 'Cordialement',
    },
    verifyExtra: {
      scanAnother: 'Scanner un autre produit',
      retryAnotherCode: 'Réessayer avec un autre code',
      newCodeLabel: 'Nouveau code de vérification',
      backHome: "Retour à l'accueil",
      refLabel: 'Réf',
      site2Badge: 'Site 2',
      lotLabel: 'Lot',
      expLabel: 'EXP',
      officialSubLabel: 'Tikiouine, Agadir',
    },
  },
};

const AR_EXTRA: Pick<SiteTranslations, 'pwa' | 'extra'> & { footerRights: string } = {
  footerRights: 'جميع الحقوق محفوظة',
  pwa: {
    installBtn: 'تثبيت التطبيق',
    installShort: 'تثبيت',
    guideTitle: 'تثبيت التطبيق',
    guideSub: 'STE BELHAJ SUD — وصول سريع على الهاتف والحاسوب',
    iosTitle: 'على آيفون / آيباد (Safari)',
    iosStep1: 'اضغط على زر المشاركة أسفل المتصفح.',
    iosStep2: 'مرّر للأسفل واختر «إضافة إلى الشاشة الرئيسية».',
    iosStep3: 'اضغط على «إضافة» في الأعلى لتثبيت أيقونة التطبيق.',
    androidTitle: 'على أندرويد (Chrome)',
    androidStep: 'اضغط على القائمة ⋮ في الأعلى، ثم اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
    desktopTitle: 'على الحاسوب (Chrome أو Edge)',
    desktopStep: 'انقر على أيقونة التثبيت في شريط العنوان أعلى المتصفح، ثم أكد «تثبيت».',
    offline: 'وضع عدم الاتصال — يتم عرض البيانات المحفوظة',
  },
  extra: {
    brandOilSubtitle: 'زيوت المحركات',
    metaTitle: 'MOTORXIA OIL — القوة التي تحمي محركك',
    whatsappGreeting: 'السلام عليكم STE BELHAJ SUD، أرغب في الحصول على معلومات حول زيوت المحركات لديكم.',
    whatsappOrderTemplate: 'أرغب في طلب',
    whatsappHeroOrder: 'أرغب في طلب MOTORXIA OIL',
    whatsappContactTitle: 'رسالة جديدة — STE BELHAJ SUD',
    whatsappLabelName: 'الاسم',
    whatsappLabelEmail: 'البريد الإلكتروني',
    whatsappLabelSubject: 'الموضوع',
    whatsappLabelMessage: 'الرسالة',
    whatsappVerifyChecked: 'لقد تحققت من المنتج',
    whatsappVerifyCode: 'الرمز',
    whatsappVerifyGeneric: 'أرغب في التحقق من أصالة منتج MOTORXIA OIL.',
    whatsappReportFake: 'أرغب في الإبلاغ عن منتج مقلّد تم اكتشافه أثناء فحص رمز QR.',
    mapTitle: 'خريطة تيكيوين، أكادير، المغرب',
    promoTags: {
      'N°1 Vente': 'الأكثر مبيعاً',
      Nouveau: 'جديد',
      Populaire: 'شائع',
      Classique: 'كلاسيكي',
    },
    typeLabels: {
      Synthétique: 'اصطناعي',
      'Semi-Synthétique': 'نصف اصطناعي',
      Minérale: 'معدني',
      Essence: 'بنزين',
      Diesel: 'ديزل',
      Moto: 'دراجات نارية',
      Transmission: 'ناقل الحركة',
      Graisse: 'شحم',
    },
    contactForm: {
      formTitle: 'إرسال رسالة',
      namePlaceholder: 'الاسم الكامل',
      emailPlaceholder: 'البريد الإلكتروني',
      subjectPlaceholder: 'الموضوع',
      messagePlaceholder: 'رسالتك...',
      sendBtn: 'إرسال',
      infoTitle: 'معلومات الاتصال',
      addressTitle: 'العنوان',
      phoneTitle: 'الهاتف',
      emailTitle: 'البريد الإلكتروني',
      sentTitle: 'رسالتك جاهزة على واتساب',
      sentSub: 'إذا لم يُفتح واتساب تلقائياً، اضغط على الزر أسفله لإرسال رسالتك.',
      openWaBtn: 'فتح واتساب',
      newMsgBtn: 'رسالة جديدة',
      errName: 'يرجى إدخال الاسم الكامل.',
      errMessage: 'يرجى كتابة رسالتك.',
    },
    orderForm: {
      editProduct: 'تعديل المنتج',
      addProduct: 'إضافة منتج',
      cancel: 'إلغاء',
      sizeLabel: 'الحجم / السعة',
      sizeSelectedPrefix: 'الحجم',
      chooseSize: 'اختر الحجم / السعة',
      qtyUnitHint: 'عدد العبوات',
      qtyDecrease: 'إنقاص الكمية',
      qtyIncrease: 'زيادة الكمية',
      unitOne: 'عبوة',
      unitMany: 'عبوات',
      updateBtn: 'تحديث هذا المنتج',
      saveBtn: 'حفظ هذا المنتج',
      savedTitle: 'المنتجات المسجلة',
      itemOne: 'منتج',
      itemMany: 'منتجات',
      emptySaved: 'لم يتم تسجيل أي منتج بعد. اختر منتجاً وحجماً ثم اضغط «حفظ هذا المنتج».',
      colProduct: 'المنتج',
      colSize: 'الحجم',
      colQty: 'الكمية',
      colActions: 'إجراءات',
      editAction: 'تعديل',
      deleteAction: 'حذف',
      errSize: 'يرجى اختيار الحجم / السعة (1L أو 1.8L أو 4L أو 5L أو 20L أو 200L).',
      errEmptyOrder: 'يرجى تسجيل منتج واحد على الأقل أو إضافته إلى السلة قبل الإرسال.',
      sendWhatsAppBtn: 'إرسال الطلب عبر واتساب',
      thanksTitle: 'شكراً لك!',
      thanksBody: 'شكراً لك! تم إرسال طلبك بنجاح. سيتواصل معك فريقنا قريباً عبر واتساب لتأكيد طلبك. شكراً لثقتك — STE BELHAJ SUD',
      openWaAgain: 'فتح واتساب مرة أخرى',
      waGreeting: 'مرحباً',
      waNewOrder: 'طلب جديد:',
      waLabelSize: 'الحجم',
      waLabelQty: 'الكمية',
      waLabelName: 'الاسم',
      waLabelPhone: 'الهاتف',
      waLabelCity: 'المدينة',
      waLabelAddress: 'العنوان',
      waLabelMessage: 'الرسالة',
      waClosing: 'يرجى تأكيد التوفر والسعر.',
      waRegards: 'مع التحية',
    },
    verifyExtra: {
      scanAnother: 'مسح منتج آخر',
      retryAnotherCode: 'إعادة المحاولة برمز آخر',
      newCodeLabel: 'أدخل الرمز الجديد',
      backHome: 'العودة إلى الرئيسية',
      refLabel: 'المرجع',
      site2Badge: 'الموقع 2',
      lotLabel: 'الدفعة',
      expLabel: 'تاريخ الصلاحية',
      officialSubLabel: 'تيكيوين، أكادير',
    },
  },
};

const EN_EXTRA: Pick<SiteTranslations, 'pwa' | 'extra'> & { footerRights: string } = {
  footerRights: 'All rights reserved',
  pwa: {
    installBtn: 'Install app',
    installShort: 'Install',
    guideTitle: 'Install the app',
    guideSub: 'STE BELHAJ SUD — Quick access on PC and mobile',
    iosTitle: 'On iPhone / iPad (Safari)',
    iosStep1: 'Tap the Share button at the bottom of your browser.',
    iosStep2: 'Scroll down and select "Add to Home Screen".',
    iosStep3: 'Tap "Add" in the top right to install the icon.',
    androidTitle: 'On Android (Chrome)',
    androidStep: 'Tap the ⋮ menu in the top right, then select "Install app" or "Add to Home screen".',
    desktopTitle: 'On PC / Mac (Chrome or Edge)',
    desktopStep: 'Click the install icon in the address bar at the top right, then confirm "Install".',
    offline: 'Offline mode — showing cached content',
  },
  extra: {
    brandOilSubtitle: 'Engine oils',
    metaTitle: 'MOTORXIA OIL — The power that protects your engine',
    whatsappGreeting: 'Hello STE BELHAJ SUD, I would like information about your engine oils.',
    whatsappOrderTemplate: 'I would like to order',
    whatsappHeroOrder: 'I would like to order MOTORXIA OIL',
    whatsappContactTitle: 'New Message — STE BELHAJ SUD',
    whatsappLabelName: 'Name',
    whatsappLabelEmail: 'Email',
    whatsappLabelSubject: 'Subject',
    whatsappLabelMessage: 'Message',
    whatsappVerifyChecked: 'I verified the product',
    whatsappVerifyCode: 'Code',
    whatsappVerifyGeneric: 'I would like to verify the authenticity of a MOTORXIA OIL product.',
    whatsappReportFake: 'I would like to REPORT A COUNTERFEIT detected during a QR scan.',
    mapTitle: 'Map of Tikiouine, Agadir, Morocco',
    promoTags: {
      'N°1 Vente': '#1 Seller',
      Nouveau: 'New',
      Populaire: 'Popular',
      Classique: 'Classic',
    },
    typeLabels: {
      Synthétique: 'Synthetic',
      'Semi-Synthétique': 'Semi-Synthetic',
      Minérale: 'Mineral',
      Essence: 'Gasoline',
      Diesel: 'Diesel',
      Moto: 'Motorcycle',
      Transmission: 'Transmission',
      Graisse: 'Grease',
    },
    contactForm: {
      formTitle: 'Send a Message',
      namePlaceholder: 'Full Name',
      emailPlaceholder: 'Email',
      subjectPlaceholder: 'Subject',
      messagePlaceholder: 'Message',
      sendBtn: 'Send',
      infoTitle: 'Contact',
      addressTitle: 'ADDRESS',
      phoneTitle: 'PHONE',
      emailTitle: 'EMAIL',
      sentTitle: 'Message ready on WhatsApp',
      sentSub: 'If WhatsApp did not open automatically, click below to send your message.',
      openWaBtn: 'Open WhatsApp',
      newMsgBtn: 'New message',
      errName: 'Please enter your name.',
      errMessage: 'Please write your message.',
    },
    orderForm: {
      editProduct: 'Edit product',
      addProduct: 'Add a product',
      cancel: 'Cancel',
      sizeLabel: 'Size / Volume',
      sizeSelectedPrefix: 'Size',
      chooseSize: 'Choose Size / Volume',
      qtyUnitHint: 'number of cans',
      qtyDecrease: 'Decrease quantity',
      qtyIncrease: 'Increase quantity',
      unitOne: 'can',
      unitMany: 'cans',
      updateBtn: 'Update this product',
      saveBtn: 'Save this product',
      savedTitle: 'Saved products',
      itemOne: 'product',
      itemMany: 'products',
      emptySaved: 'No products saved yet. Choose a product, a size, and click "Save this product".',
      colProduct: 'Product',
      colSize: 'Size',
      colQty: 'Quantity',
      colActions: 'Actions',
      editAction: 'Edit',
      deleteAction: 'Delete',
      errSize: 'Please select a Size / Volume (1L, 1.8L, 4L, 5L, 20L or 200L).',
      errEmptyOrder: 'Please save at least one product or add one to your cart before sending.',
      sendWhatsAppBtn: 'Send inquiry on WhatsApp',
      thanksTitle: 'Thank you!',
      thanksBody: 'Thank you! Your inquiry has been sent successfully. Our team will contact you shortly on WhatsApp to confirm your order. Thank you for your trust — STE BELHAJ SUD',
      openWaAgain: 'Open WhatsApp again',
      waGreeting: 'Hello',
      waNewOrder: 'New order:',
      waLabelSize: 'Size',
      waLabelQty: 'Quantity',
      waLabelName: 'Name',
      waLabelPhone: 'Phone',
      waLabelCity: 'City',
      waLabelAddress: 'Address',
      waLabelMessage: 'Message',
      waClosing: 'Please confirm availability and price.',
      waRegards: 'Best regards',
    },
    verifyExtra: {
      scanAnother: 'Scan another product',
      retryAnotherCode: 'Retry with another code',
      newCodeLabel: 'New verification code',
      backHome: 'Back to home',
      refLabel: 'Ref',
      site2Badge: 'Site 2',
      lotLabel: 'Lot',
      expLabel: 'EXP',
      officialSubLabel: 'Tikiouine, Agadir',
    },
  },
};

function mergeTranslation(
  base: BaseTranslations,
  ext: Pick<SiteTranslations, 'pwa' | 'extra'> & { footerRights: string }
): SiteTranslations {
  return {
    ...base,
    footer: {
      ...base.footer,
      rights: ext.footerRights,
    },
    pwa: ext.pwa,
    extra: ext.extra,
  };
}

export const TRANSLATIONS: Record<Language, SiteTranslations> = {
  fr: mergeTranslation(FR, FR_EXTRA),
  ar: mergeTranslation(AR, AR_EXTRA),
  en: mergeTranslation(EN, EN_EXTRA),
  es: mergeTranslation(ES, EN_EXTRA),
  de: mergeTranslation(DE, EN_EXTRA),
  it: mergeTranslation(IT, EN_EXTRA),
  pt: mergeTranslation(PT, EN_EXTRA),
  tr: mergeTranslation(TR, EN_EXTRA),
};

export function getTranslations(lang: Language): SiteTranslations {
  return TRANSLATIONS[lang] ?? TRANSLATIONS.fr;
}
