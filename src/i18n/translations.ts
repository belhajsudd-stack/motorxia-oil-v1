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
  };
}

const FR: SiteTranslations = {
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
    officialWebsite: 'Visit Official Website',
    hours: 'Lun - Sam : 08h30 - 18h30',
    address: 'N°1207, Tikiouine, Agadir, Maroc',
    locationLabel: 'Tikiouine, Agadir, Maroc',
  },
  hero: {
    viewProduct: 'Voir Produit',
    ourProducts: 'Nos Produits',
    prevSlide: 'Slide précédent',
    nextSlide: 'Slide suivant',
    countries: '74+ Pays',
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
    motorOilsLabel: 'NOS HUILES MOTEUR',
    popularTitle: 'Nos Viscosités Populaires',
    popularSubtitle: 'Des formulations testées pour tous vos moteurs, en toutes conditions.',
    viewAllProducts: 'Voir tous les produits',
    popularEmptyTitle: "Les produits populaires seront affichés ici après la connexion avec le site de l'entreprise",
    popularEmptySub: 'En attente de connexion avec le site 2 - Stebelhajesudd',
    industrialStandards: 'STANDARDS INDUSTRIELS',
    whyTitle: 'Pourquoi MOTORXIA OIL',
    categories: {
      'huiles-moteur': { title: 'Huiles Moteur', desc: 'SAE 40, 5W-30, 10W-40, 15W-40, 20W-50, HD50' },
      'huiles-boite': { title: 'Huiles Boîte', desc: 'Transmissions manuelles & ponts' },
      graisses: { title: 'Graisses', desc: 'MP3, EP2, EP3 multi-usages' },
      refroidissement: { title: 'Liquide Refroidissement', desc: 'Protection anti-surchauffe' },
      atf: { title: 'ATF', desc: 'Transmission automatique & DEX-VI' },
    },
    whyLeft: [
      'Processus complet en interne, de la matière première au produit fini.',
      'Qualité constante contrôlée sur chaque lot.',
      'API, OEM, ACEA, JASO — Toutes spécifications internationales.',
      'Support technique après-vente disponible pour nos clients.',
    ],
    whyRight: [
      'Utilisation garantie des meilleures matières premières, huiles de base et additifs.',
      'Standards d’exportation internationale (+74 pays dans le monde).',
      'Large gamme de produits pour véhicules routiers et tout-terrain (Off-Road).',
      'Laboratoire & R&D de haut niveau pour accompagner nos clients.',
    ],
    pillars: [
      { num: '01.', title: 'Qualité', desc: 'Formulations contrôlées conformes aux exigences API SN, ACEA et constructeurs.' },
      { num: '02.', title: 'Protection', desc: 'Réduction immédiate de l’usure, des dépôts et de l’oxydation interne.' },
      { num: '03.', title: 'Performance', desc: 'Viscosité stable du démarrage à froid jusqu’aux trajets intensifs.' },
      { num: '04.', title: 'Made in Morocco', desc: 'Production et embouteillage à Tikiouine, Agadir avec traçabilité complète.' },
    ],
  },
  quality: {
    eyebrow: 'Système Qualité MOTORXIA OIL',
    titlePrefix: 'Qualité',
    subtitle: 'Chaque lot MOTORXIA OIL passe par 4 étapes de contrôle strictes du laboratoire jusqu’à votre livraison.',
    steps: [
      { title: 'Sélection', desc: 'Matières premières rigoureusement choisies auprès de fournisseurs certifiés pour une base pure.' },
      { title: 'Contrôle Labo ASTM', desc: 'Chaque lot subit des tests de pénétration, point de goutte et résistance à l’eau.' },
      { title: 'Stockage', desc: 'Stockage hermétique et propre à l’abri de l’humidité et de la poussière.' },
      { title: 'Livraison', desc: 'Expédition rapide et sécurisée vers Marrakech, Casablanca, Rabat, Fès, Agadir et Tanger.' },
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
    eyebrow: 'Industrie Marocaine · Tikiouine, Agadir',
    title: 'Qui Sommes-Nous',
    heading: 'Production & Bottling des huiles moteur au Maroc',
    p1: "Implantée dans la zone industrielle de Tikiouine à Agadir, l'unité MOTORXIA OIL assure la formulation, le mélange et l'embouteillage de lubrifiants automobiles et industriels répondant aux normes internationales.",
    p2: 'Chaque lot suit un contrôle qualité rigoureux en laboratoire afin de garantir une protection fiable face aux températures élevées, aux longs trajets et aux exigences des professionnels de la mécanique.',
    bullets: [
      'Contrôle viscosité et additifs sur chaque lot de production',
      'Conditionnements adaptés : 1L, 4L, 5L, 1Kg et 5Kg',
      'Traçabilité unitaire par code-barres EAN-13',
    ],
  },
  contact: {
    eyebrow: 'SIÈGE & UNITÉ DE PRODUCTION',
    title: 'Contact & Localisation',
    note: 'Visitez notre unité à Tikiouine ou soumettez votre besoin via le formulaire Demande de Produits.',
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
    requestProductFr: 'Demande du produit',
    requestProductAr: 'طلب المنتوج',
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
    desc: 'Production et embouteillage de lubrifiants automobiles haute performance à Tikiouine, Agadir, Maroc.',
    linksTitle: 'Nos Produits',
    contactTitle: 'Contact & Localisation',
    location: 'Tikiouine, Agadir, Maroc',
    slogan: 'La puissance qui protège votre moteur',
  },
};

const AR: SiteTranslations = {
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
    countries: '+74 دولة',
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
    industrialStandards: 'المعايير الصناعية',
    whyTitle: 'لماذا MOTORXIA OIL',
    categories: {
      'huiles-moteur': { title: 'زيوت المحركات', desc: 'SAE 40, 5W-30, 10W-40, 15W-40, 20W-50, HD50' },
      'huiles-boite': { title: 'زيوت علبة السرعة', desc: 'ناقل الحركة اليدوي والمحاور' },
      graisses: { title: 'الشحوم الصناعية', desc: 'MP3, EP2, EP3 متعددة الاستعمالات' },
      refroidissement: { title: 'سائل التبريد', desc: 'حماية ضد ارتفاع الحرارة' },
      atf: { title: 'ATF', desc: 'ناقل الحركة الأوتوماتيكي و DEX-VI' },
    },
    whyLeft: [
      'إنتاج متكامل داخلياً من المادة الأولية إلى المنتج النهائي.',
      'جودة ثابتة ومراقبة في كل دفعة إنتاج.',
      'API, OEM, ACEA, JASO — جميع المعايير الدولية.',
      'دعم تقني بعد البيع متوفر لجميع زبنائنا.',
    ],
    whyRight: [
      'استعمال مضمون لأفضل المواد الأولية وزيوت الأساس والإضافات.',
      'معايير التصدير الدولية (+74 دولة عبر العالم).',
      'تشكيلة واسعة للسيارات والمركبات الوعرة (Off-Road).',
      'مختبر وبحث وتطوير عالي المستوى لمواكبة زبنائنا.',
    ],
    pillars: [
      { num: '01.', title: 'الجودة', desc: 'تركيبات مراقبة مطابقة لمعايير API SN و ACEA ومصنعي السيارات.' },
      { num: '02.', title: 'الحماية', desc: 'تقليل فوري للتآكل والترسبات والأكسدة داخل المحرك.' },
      { num: '03.', title: 'الأداء', desc: 'لزوجة مستقرة من التشغيل البارد حتى المسافات الطويلة.' },
      { num: '04.', title: 'صنع في المغرب', desc: 'إنتاج وتعبئة في تيكيوين بأكادير مع تتبع كامل.' },
    ],
  },
  quality: {
    eyebrow: 'نظام الجودة MOTORXIA OIL',
    titlePrefix: 'الجودة',
    subtitle: 'حنا فـ MOTORXIA OIL ما كنبيعوش غير الزيت والشحم، كنبيعو الثقة. كل دفعة كتدوز من 4 مراحل ديال المراقبة قبل ما توصل ليك.',
    steps: [
      { title: 'الاختيار', desc: 'كنختارو المواد الأولية بعناية، من موردين موثوقين، باش نضمنو أساس نقي وقوي.' },
      { title: 'المراقبة فـ المختبر ASTM', desc: 'كل دفعة كتدوز من اختبارات دقيقة كتشمل اللزوجة، نقطة الانصهار، ومقاومة الماء.' },
      { title: 'التخزين النظيف', desc: 'تخزين محكم ومغلق، باش ما يدخلش الماء ولا الغبرة للمنتوج. نظافة 100%.' },
      { title: 'التوصيل الآمن', desc: 'توصيل سريع وآمن لجميع المدن: مراكش، كازا، الرباط، فاس، أكادير، طنجة.' },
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
    eyebrow: 'صناعة مغربية · تيكيوين، أكادير',
    title: 'من نحن',
    heading: 'إنتاج وتعبئة زيوت المحركات في المغرب',
    p1: 'تتواجد وحدة MOTORXIA OIL في المنطقة الصناعية تيكيوين بأكادير، وتتولى تركيب ومزج وتعبئة زيوت السيارات والزيوت الصناعية المطابقة للمعايير الدولية.',
    p2: 'يخضع كل منتج لمراقبة جودة دقيقة داخل المختبر لضمان حماية موثوقة ضد الحرارة المرتفعة، والمسافات الطويلة، ومتطلبات مهنيي الميكانيك.',
    bullets: [
      'مراقبة اللزوجة والإضافات في كل دفعة إنتاج',
      'عبوات مناسبة: 1L، 4L، 5L، 1Kg و 5Kg',
      'تتبع كل وحدة عبر الكود بار EAN-13',
    ],
  },
  contact: {
    eyebrow: 'المقر ووحدة الإنتاج',
    title: 'التواصل والموقع',
    note: 'قم بزيارة وحدتنا في تيكيوين أو أرسل طلبك عبر استمارة طلب المنتجات.',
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
    requestProductFr: 'Demande du produit',
    requestProductAr: 'طلب المنتوج',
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
    title: 'الأسئلة اللي كيسولوها الناس',
    subtitle: 'كل ما كتحتاج تعرفو على اختيار اللزوجة المناسبة، مدة تبديل الزيت، وطريقة التوصيل والأداء.',
    items: [
      {
        q: 'شنو الفرق بين SAE 40 و 20W50؟',
        a: 'زيت SAE 40 أحادي الدرجة (Monograde) ومستقر في الحرارة للمحركات القديمة، أما 20W50 فهو متعدد الدرجات (Multigrade) سائل في البرد وثقيل في الحرارة.',
      },
      {
        q: 'شحال من مرة خاصني نبدل الزيت؟',
        a: 'كل 5.000 كم للزيت المعدني، و10.000 كم للزيت الاصطناعي، أو كل 6 أشهر.',
      },
      {
        q: 'واش كديرو التوصيل لجميع المدن؟',
        a: 'نعم، نوصل لجميع مدن المغرب: 24-48 ساعة لأكادير ومراكش والدار البيضاء، و48-72 ساعة لباقي المدن.',
      },
      {
        q: 'كيفاش نخلص الطلبية ديالي؟',
        a: 'يمكن ليك تخلص كاش عند التوصيل (بعد المعاينة)، ولا عبر تحويل بنكي للطلبات الكبيرة ديال الجملة والموزعين. لا يوجد أداء عبر الإنترنت.',
      },
    ],
  },
  footer: {
    desc: 'إنتاج وتعبئة زيوت السيارات عالية الأداء في تيكيوين، أكادير، المغرب.',
    linksTitle: 'منتجاتنا',
    contactTitle: 'التواصل والموقع',
    location: 'تيكيوين، أكادير، المغرب',
    slogan: 'القوة التي تحمي محركك',
  },
};

const EN: SiteTranslations = {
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
    officialWebsite: 'Visit Official Website',
    hours: 'Mon - Sat: 08:30 - 18:30',
    address: 'No. 1207, Tikiouine, Agadir, Morocco',
    locationLabel: 'Tikiouine, Agadir, Morocco',
  },
  hero: {
    viewProduct: 'View Product',
    ourProducts: 'Our Products',
    prevSlide: 'Previous slide',
    nextSlide: 'Next slide',
    countries: '74+ Countries',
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
    industrialStandards: 'INDUSTRIAL STANDARDS',
    whyTitle: 'Why MOTORXIA OIL',
    categories: {
      'huiles-moteur': { title: 'Engine Oils', desc: 'SAE 40, 5W-30, 10W-40, 15W-40, 20W-50, HD50' },
      'huiles-boite': { title: 'Gear Oils', desc: 'Manual transmissions & axles' },
      graisses: { title: 'Greases', desc: 'MP3, EP2, EP3 multi-purpose' },
      refroidissement: { title: 'Coolant', desc: 'Anti-overheating protection' },
      atf: { title: 'ATF', desc: 'Automatic transmission & DEX-VI' },
    },
    whyLeft: [
      'Complete in-house process from raw material to finished product.',
      'Consistent quality tested on every batch.',
      'API, OEM, ACEA, JASO — All international specifications.',
      'Dedicated after-sales technical support for our clients.',
    ],
    whyRight: [
      'Guaranteed use of top-grade raw materials, base oils and additives.',
      'International export standards (+74 countries worldwide).',
      'Wide product range for road and off-road vehicles.',
      'High-level laboratory & R&D supporting our customers.',
    ],
    pillars: [
      { num: '01.', title: 'Quality', desc: 'Controlled formulations compliant with API SN, ACEA and OEM requirements.' },
      { num: '02.', title: 'Protection', desc: 'Immediate reduction of wear, deposits and internal oxidation.' },
      { num: '03.', title: 'Performance', desc: 'Stable viscosity from cold start to heavy-duty trips.' },
      { num: '04.', title: 'Made in Morocco', desc: 'Manufactured and bottled in Tikiouine, Agadir with full traceability.' },
    ],
  },
  quality: {
    eyebrow: 'MOTORXIA OIL Quality System',
    titlePrefix: 'Quality',
    subtitle: 'Every MOTORXIA OIL batch undergoes 4 strict control steps from lab to delivery.',
    steps: [
      { title: 'Selection', desc: 'Carefully selected raw materials from certified suppliers for a pure base.' },
      { title: 'ASTM Lab Control', desc: 'Each batch is tested for penetration, dropping point and water resistance.' },
      { title: 'Storage', desc: 'Clean, sealed storage protected from moisture and dust.' },
      { title: 'Delivery', desc: 'Fast and safe shipping across Marrakech, Casablanca, Rabat, Fes, Agadir and Tangier.' },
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
    eyebrow: 'Moroccan Industry · Tikiouine, Agadir',
    title: 'About Us',
    heading: 'Engine oil manufacturing & bottling in Morocco',
    p1: 'Located in the Tikiouine industrial zone in Agadir, the MOTORXIA OIL facility formulates, blends and bottles automotive and industrial lubricants meeting international standards.',
    p2: 'Every batch passes strict laboratory quality control to ensure reliable protection against high temperatures, long distances and professional workshop demands.',
    bullets: [
      'Viscosity and additive testing on every production batch',
      'Flexible packaging: 1L, 4L, 5L, 1Kg and 5Kg',
      'Unit traceability via EAN-13 barcode',
    ],
  },
  contact: {
    eyebrow: 'HEADQUARTERS & PLANT',
    title: 'Contact & Location',
    note: 'Visit our facility in Tikiouine or submit your request via the Product Inquiry form.',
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
    requestProductAr: 'طلب المنتوج',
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
    desc: 'Production and bottling of high-performance automotive lubricants in Tikiouine, Agadir, Morocco.',
    linksTitle: 'Our Products',
    contactTitle: 'Contact & Location',
    location: 'Tikiouine, Agadir, Morocco',
    slogan: 'The power that protects your engine',
  },
};

const ES: SiteTranslations = {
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
    officialWebsite: 'Visit Official Website',
    hours: 'Lun - Sáb: 08:30 - 18:30',
    address: 'N°1207, Tikiouine, Agadir, Marruecos',
    locationLabel: 'Tikiouine, Agadir, Marruecos',
  },
  hero: {
    viewProduct: 'Ver Producto',
    ourProducts: 'Nuestros Productos',
    prevSlide: 'Diapositiva anterior',
    nextSlide: 'Siguiente diapositiva',
    countries: '74+ Países',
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
    industrialStandards: 'ESTÁNDARES INDUSTRIALES',
    whyTitle: 'Por qué MOTORXIA OIL',
    categories: {
      'huiles-moteur': { title: 'Aceites de Motor', desc: 'SAE 40, 5W-30, 10W-40, 15W-40, 20W-50, HD50' },
      'huiles-boite': { title: 'Aceites de Caja', desc: 'Transmisiones manuales y ejes' },
      graisses: { title: 'Grasas', desc: 'MP3, EP2, EP3 multiuso' },
      refroidissement: { title: 'Refrigerante', desc: 'Protección contra sobrecalentamiento' },
      atf: { title: 'ATF', desc: 'Transmisión automática y DEX-VI' },
    },
    whyLeft: [
      'Proceso completo interno desde la materia prima al producto final.',
      'Calidad constante controlada en cada lote.',
      'API, OEM, ACEA, JASO — Todas las especificaciones internacionales.',
      'Soporte técnico posventa disponible para nuestros clientes.',
    ],
    whyRight: [
      'Uso garantizado de las mejores materias primas, aceites base y aditivos.',
      'Estándares de exportación internacional (+74 países).',
      'Amplia gama para vehículos de carretera y todoterreno (Off-Road).',
      'Laboratorio e I+D de alto nivel para apoyar a nuestros clientes.',
    ],
    pillars: [
      { num: '01.', title: 'Calidad', desc: 'Fórmulas controladas conformes a API SN, ACEA y fabricantes.' },
      { num: '02.', title: 'Protección', desc: 'Reducción inmediata del desgaste, depósitos y oxidación.' },
      { num: '03.', title: 'Rendimiento', desc: 'Viscosidad estable desde el arranque en frío hasta viajes intensos.' },
      { num: '04.', title: 'Hecho en Marruecos', desc: 'Producción y envasado en Tikiouine, Agadir con trazabilidad total.' },
    ],
  },
  quality: {
    eyebrow: 'Sistema de Calidad MOTORXIA OIL',
    titlePrefix: 'Calidad',
    subtitle: 'Cada lote MOTORXIA OIL pasa por 4 estrictas etapas de control del laboratorio a la entrega.',
    steps: [
      { title: 'Selección', desc: 'Materias primas elegidas rigurosamente de proveedores certificados.' },
      { title: 'Control Lab. ASTM', desc: 'Cada lote se somete a pruebas de penetración, punto de gota y resistencia al agua.' },
      { title: 'Almacenamiento', desc: 'Almacenamiento hermético y limpio protegido de humedad y polvo.' },
      { title: 'Entrega', desc: 'Envío rápido y seguro a Marrakech, Casablanca, Rabat, Fez, Agadir y Tánger.' },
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
    eyebrow: 'Industria Marroquí · Tikiouine, Agadir',
    title: 'Quiénes Somos',
    heading: 'Producción y envasado de aceites de motor en Marruecos',
    p1: 'Ubicada en la zona industrial de Tikiouine en Agadir, la planta MOTORXIA OIL formula, mezcla y envasa lubricantes automotrices e industriales según normas internacionales.',
    p2: 'Cada lote sigue un riguroso control en laboratorio para garantizar protección fiable frente a altas temperaturas y largos recorridos.',
    bullets: [
      'Control de viscosidad y aditivos en cada lote',
      'Envases adaptados: 1L, 4L, 5L, 1Kg y 5Kg',
      'Trazabilidad unitaria por código de barras EAN-13',
    ],
  },
  contact: {
    eyebrow: 'SEDE Y PLANTA',
    title: 'Contacto y Ubicación',
    note: 'Visite nuestra planta en Tikiouine o envíe su solicitud mediante el formulario.',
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
    requestProductAr: 'طلب المنتوج',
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
    desc: 'Producción y envasado de lubricantes automotrices de alto rendimiento en Tikiouine, Agadir, Marruecos.',
    linksTitle: 'Nuestros Productos',
    contactTitle: 'Contacto y Ubicación',
    location: 'Tikiouine, Agadir, Marruecos',
    slogan: 'La fuerza que protege tu motor',
  },
};

const DE: SiteTranslations = {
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
    officialWebsite: 'Visit Official Website',
    hours: 'Mo - Sa: 08:30 - 18:30',
    address: 'Nr. 1207, Tikiouine, Agadir, Marokko',
    locationLabel: 'Tikiouine, Agadir, Marokko',
  },
  hero: {
    viewProduct: 'Produkt ansehen',
    ourProducts: 'Unsere Produkte',
    prevSlide: 'Vorherige Folie',
    nextSlide: 'Nächste Folie',
    countries: '74+ Länder',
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
    industrialStandards: 'INDUSTRIESTANDARDS',
    whyTitle: 'Warum MOTORXIA OIL',
    categories: {
      'huiles-moteur': { title: 'Motoröle', desc: 'SAE 40, 5W-30, 10W-40, 15W-40, 20W-50, HD50' },
      'huiles-boite': { title: 'Getriebeöle', desc: 'Schaltgetriebe & Achsen' },
      graisses: { title: 'Schmierfette', desc: 'MP3, EP2, EP3 Mehrzweck' },
      refroidissement: { title: 'Kühlmittel', desc: 'Überhitzungsschutz' },
      atf: { title: 'ATF', desc: 'Automatikgetriebe & DEX-VI' },
    },
    whyLeft: [
      'Vollständiger interner Prozess vom Rohstoff bis zum Endprodukt.',
      'Konstante Qualität, bei jeder Charge geprüft.',
      'API, OEM, ACEA, JASO — Alle internationalen Normen.',
      'Technischer Kundendienst für unsere Kunden.',
    ],
    whyRight: [
      'Garantierte Verwendung bester Rohstoffe, Grundöle und Additive.',
      'Internationale Exportstandards (+74 Länder weltweit).',
      'Breites Sortiment für Straßen- und Geländefahrzeuge.',
      'Hochmodernes Labor & F&E für unsere Partner.',
    ],
    pillars: [
      { num: '01.', title: 'Qualität', desc: 'Kontrollierte Formeln nach API SN, ACEA und Herstellervorgaben.' },
      { num: '02.', title: 'Schutz', desc: 'Sofortige Reduzierung von Verschleiß, Ablagerungen und Oxidation.' },
      { num: '03.', title: 'Leistung', desc: 'Stabile Viskosität vom Kaltstart bis zur Langstrecke.' },
      { num: '04.', title: 'Made in Morocco', desc: 'Produktion und Abfüllung in Tikiouine, Agadir mit voller Rückverfolgbarkeit.' },
    ],
  },
  quality: {
    eyebrow: 'MOTORXIA OIL Qualitätssystem',
    titlePrefix: 'Qualität',
    subtitle: 'Jede Charge MOTORXIA OIL durchläuft 4 strenge Kontrollen vom Labor bis zur Lieferung.',
    steps: [
      { title: 'Auswahl', desc: 'Sorgfältig ausgewählte Rohstoffe zertifizierter Lieferanten.' },
      { title: 'ASTM Labortest', desc: 'Penetrations-, Tropfpunkt- und Wasserbeständigkeitsprüfung jeder Charge.' },
      { title: 'Lagerung', desc: 'Saubere, hermetische Lagerung geschützt vor Feuchtigkeit und Staub.' },
      { title: 'Lieferung', desc: 'Schneller Versand nach Marrakesch, Casablanca, Rabat, Fès, Agadir und Tanger.' },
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
    eyebrow: 'Marokkanische Industrie · Tikiouine, Agadir',
    title: 'Über uns',
    heading: 'Herstellung & Abfüllung von Motorölen in Marokko',
    p1: 'Im Industriegebiet Tikiouine in Agadir formuliert, mischt und füllt MOTORXIA OIL Fahrzeug- und Industrieschmierstoffe nach internationalen Standards ab.',
    p2: 'Jede Charge durchläuft strenge Laborkontrollen für zuverlässigen Schutz bei hohen Temperaturen und langen Strecken.',
    bullets: [
      'Viskositäts- und Additivprüfung jeder Produktionscharge',
      'Gebindegrößen: 1L, 4L, 5L, 1Kg und 5Kg',
      'Einzelrückverfolgbarkeit per EAN-13-Barcode',
    ],
  },
  contact: {
    eyebrow: 'HAUPTSITZ & WERK',
    title: 'Kontakt & Standort',
    note: 'Besuchen Sie unser Werk in Tikiouine oder senden Sie Ihre Anfrage über das Formular.',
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
    requestProductAr: 'طلب المنتوج',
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
    desc: 'Produktion und Abfüllung von Hochleistungs-Schmierstoffen in Tikiouine, Agadir, Marokko.',
    linksTitle: 'Unsere Produkte',
    contactTitle: 'Kontakt & Standort',
    location: 'Tikiouine, Agadir, Marokko',
    slogan: 'Die Kraft, die Ihren Motor schützt',
  },
};

const IT: SiteTranslations = {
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
    officialWebsite: 'Visit Official Website',
    hours: 'Lun - Sab: 08:30 - 18:30',
    address: 'N°1207, Tikiouine, Agadir, Marocco',
    locationLabel: 'Tikiouine, Agadir, Marocco',
  },
  hero: {
    viewProduct: 'Vedi Prodotto',
    ourProducts: 'I Nostri Prodotti',
    prevSlide: 'Slide precedente',
    nextSlide: 'Slide successiva',
    countries: '74+ Paesi',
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
    industrialStandards: 'STANDARD INDUSTRIALI',
    whyTitle: 'Perché MOTORXIA OIL',
    categories: {
      'huiles-moteur': { title: 'Oli Motore', desc: 'SAE 40, 5W-30, 10W-40, 15W-40, 20W-50, HD50' },
      'huiles-boite': { title: 'Oli Cambio', desc: 'Trasmissioni manuali e ponti' },
      graisses: { title: 'Grassi', desc: 'MP3, EP2, EP3 multiuso' },
      refroidissement: { title: 'Refrigerante', desc: 'Protezione antisurriscaldamento' },
      atf: { title: 'ATF', desc: 'Cambio automatico e DEX-VI' },
    },
    whyLeft: [
      'Processo interno completo dalla materia prima al prodotto finito.',
      'Qualità costante controllata su ogni lotto.',
      'API, OEM, ACEA, JASO — Tutte le specifiche internazionali.',
      'Supporto tecnico post-vendita per i nostri clienti.',
    ],
    whyRight: [
      'Uso garantito delle migliori materie prime, oli base e additivi.',
      'Standard di esportazione internazionale (+74 paesi).',
      'Ampia gamma per veicoli stradali e fuoristrada (Off-Road).',
      'Laboratorio e R&S di alto livello per i nostri clienti.',
    ],
    pillars: [
      { num: '01.', title: 'Qualità', desc: 'Formulazioni controllate conformi a API SN, ACEA e costruttori.' },
      { num: '02.', title: 'Protezione', desc: 'Riduzione immediata di usura, depositi e ossidazione.' },
      { num: '03.', title: 'Prestazioni', desc: 'Viscosità stabile dall’avviamento a freddo ai lunghi tragitti.' },
      { num: '04.', title: 'Made in Morocco', desc: 'Produzione e imbottigliamento a Tikiouine, Agadir con tracciabilità totale.' },
    ],
  },
  quality: {
    eyebrow: 'Sistema Qualità MOTORXIA OIL',
    titlePrefix: 'Qualità',
    subtitle: 'Ogni lotto MOTORXIA OIL supera 4 rigorosi controlli dal laboratorio alla consegna.',
    steps: [
      { title: 'Selezione', desc: 'Materie prime selezionate da fornitori certificati.' },
      { title: 'Controllo Lab ASTM', desc: 'Test di penetrazione, punto di goccia e resistenza all’acqua su ogni lotto.' },
      { title: 'Stoccaggio', desc: 'Stoccaggio ermetico e pulito al riparo da umidità e polvere.' },
      { title: 'Consegna', desc: 'Spedizione rapida verso Marrakech, Casablanca, Rabat, Fes, Agadir e Tangeri.' },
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
    eyebrow: 'Industria Marocchina · Tikiouine, Agadir',
    title: 'Chi Siamo',
    heading: 'Produzione e imbottigliamento di oli motore in Marocco',
    p1: 'Situata nella zona industriale di Tikiouine ad Agadir, MOTORXIA OIL formula, miscela e imbottiglia lubrificanti automobilistici e industriali conformi agli standard internazionali.',
    p2: 'Ogni lotto segue rigorosi controlli di laboratorio per garantire protezione affidabile alle alte temperature e sulle lunghe distanze.',
    bullets: [
      'Controllo viscosità e additivi su ogni lotto',
      'Formati adatti: 1L, 4L, 5L, 1Kg e 5Kg',
      'Tracciabilità unitaria con codice a barre EAN-13',
    ],
  },
  contact: {
    eyebrow: 'SEDE E STABILIMENTO',
    title: 'Contatti e Posizione',
    note: 'Visita il nostro stabilimento a Tikiouine o invia la richiesta tramite il modulo.',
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
    requestProductAr: 'طلب المنتوج',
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
    desc: 'Produzione e imbottigliamento di lubrificanti ad alte prestazioni a Tikiouine, Agadir, Marocco.',
    linksTitle: 'I Nostri Prodotti',
    contactTitle: 'Contatti e Posizione',
    location: 'Tikiouine, Agadir, Marocco',
    slogan: 'La potenza che protegge il tuo motore',
  },
};

const PT: SiteTranslations = {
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
    officialWebsite: 'Visit Official Website',
    hours: 'Seg - Sáb: 08:30 - 18:30',
    address: 'N°1207, Tikiouine, Agadir, Marrocos',
    locationLabel: 'Tikiouine, Agadir, Marrocos',
  },
  hero: {
    viewProduct: 'Ver Produto',
    ourProducts: 'Os Nossos Produtos',
    prevSlide: 'Slide anterior',
    nextSlide: 'Próximo slide',
    countries: '74+ Países',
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
    industrialStandards: 'NORMAS INDUSTRIAIS',
    whyTitle: 'Porquê MOTORXIA OIL',
    categories: {
      'huiles-moteur': { title: 'Óleos de Motor', desc: 'SAE 40, 5W-30, 10W-40, 15W-40, 20W-50, HD50' },
      'huiles-boite': { title: 'Óleos de Caixa', desc: 'Transmissões manuais e eixos' },
      graisses: { title: 'Massas Lubrificantes', desc: 'MP3, EP2, EP3 multiusos' },
      refroidissement: { title: 'Líquido Refrigeração', desc: 'Proteção contra sobreaquecimento' },
      atf: { title: 'ATF', desc: 'Transmissão automática e DEX-VI' },
    },
    whyLeft: [
      'Processo interno completo da matéria-prima ao produto final.',
      'Qualidade constante controlada em cada lote.',
      'API, OEM, ACEA, JASO — Todas as especificações internacionais.',
      'Suporte técnico pós-venda para os nossos clientes.',
    ],
    whyRight: [
      'Utilização garantida das melhores matérias-primas, óleos base e aditivos.',
      'Normas internacionais de exportação (+74 países).',
      'Vasta gama para veículos de estrada e todo-o-terreno.',
      'Laboratório e I&D de alto nível para apoiar os clientes.',
    ],
    pillars: [
      { num: '01.', title: 'Qualidade', desc: 'Fórmulas controladas em conformidade com API SN, ACEA e construtores.' },
      { num: '02.', title: 'Proteção', desc: 'Redução imediata do desgaste, depósitos e oxidação.' },
      { num: '03.', title: 'Desempenho', desc: 'Viscosidade estável desde o arranque a frio até longas viagens.' },
      { num: '04.', title: 'Made in Morocco', desc: 'Produção e engarrafamento em Tikiouine, Agadir com rastreabilidade total.' },
    ],
  },
  quality: {
    eyebrow: 'Sistema de Qualidade MOTORXIA OIL',
    titlePrefix: 'Qualidade',
    subtitle: 'Cada lote MOTORXIA OIL passa por 4 etapas rigorosas de controlo do laboratório à entrega.',
    steps: [
      { title: 'Seleção', desc: 'Matérias-primas rigorosamente escolhidas junto de fornecedores certificados.' },
      { title: 'Controlo Lab ASTM', desc: 'Testes de penetração, ponto de gota e resistência à água em cada lote.' },
      { title: 'Armazenamento', desc: 'Armazenamento hermético e limpo ao abrigo de humidade e poeira.' },
      { title: 'Entrega', desc: 'Envio rápido e seguro para Marraquexe, Casablanca, Rabat, Fez, Agadir e Tânger.' },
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
    eyebrow: 'Indústria Marroquina · Tikiouine, Agadir',
    title: 'Quem Somos',
    heading: 'Produção e engarrafamento de óleos de motor em Marrocos',
    p1: 'Localizada na zona industrial de Tikiouine em Agadir, a MOTORXIA OIL formula, mistura e engarrafa lubrificantes automóveis e industriais segundo normas internacionais.',
    p2: 'Cada lote segue rigoroso controlo de laboratório para garantir proteção fiável contra altas temperaturas e longos percursos.',
    bullets: [
      'Controlo de viscosidade e aditivos em cada lote',
      'Embalagens adaptadas: 1L, 4L, 5L, 1Kg e 5Kg',
      'Rastreabilidade unitária por código de barras EAN-13',
    ],
  },
  contact: {
    eyebrow: 'SEDE E FÁBRICA',
    title: 'Contacto e Localização',
    note: 'Visite a nossa unidade em Tikiouine ou envie o seu pedido através do formulário.',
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
    requestProductAr: 'طلب المنتوج',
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
    desc: 'Produção e engarrafamento de lubrificantes de alto desempenho em Tikiouine, Agadir, Marrocos.',
    linksTitle: 'Os Nossos Produtos',
    contactTitle: 'Contacto e Localização',
    location: 'Tikiouine, Agadir, Marrocos',
    slogan: 'A força que protege o seu motor',
  },
};

const TR: SiteTranslations = {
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
    countries: '74+ Ülke',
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
    industrialStandards: 'ENDÜSTRİYEL STANDARTLAR',
    whyTitle: 'Neden MOTORXIA OIL',
    categories: {
      'huiles-moteur': { title: 'Motor Yağları', desc: 'SAE 40, 5W-30, 10W-40, 15W-40, 20W-50, HD50' },
      'huiles-boite': { title: 'Şanzıman Yağları', desc: 'Manuel şanzıman ve akslar' },
      graisses: { title: 'Gres Yağları', desc: 'MP3, EP2, EP3 çok amaçlı' },
      refroidissement: { title: 'Soğutma Sıvısı', desc: 'Aşırı ısınma koruması' },
      atf: { title: 'ATF', desc: 'Otomatik şanzıman ve DEX-VI' },
    },
    whyLeft: [
      'Hammaddeden bitmiş ürüne kadar tamamen şirket içi üretim süreci.',
      'Her partide kontrol edilen tutarlı kalite.',
      'API, OEM, ACEA, JASO — Tüm uluslararası standartlar.',
      'Müşterilerimiz için satış sonrası teknik destek.',
    ],
    whyRight: [
      'En iyi hammadde, baz yağ ve katkı maddelerinin garantili kullanımı.',
      'Uluslararası ihracat standartları (+74 ülke).',
      'Binek ve arazi araçları için geniş ürün yelpazesi.',
      'Müşterilerimizi destekleyen üst düzey laboratuvar ve Ar-Ge.',
    ],
    pillars: [
      { num: '01.', title: 'Kalite', desc: 'API SN, ACEA ve üretici standartlarına uygun kontrollü formüller.' },
      { num: '02.', title: 'Koruma', desc: 'Aşınma, tortu ve oksidasyonda anında azalma.' },
      { num: '03.', title: 'Performans', desc: 'Soğuk çalıştırmadan uzun yola kadar stabil viskozite.' },
      { num: '04.', title: 'Made in Morocco', desc: 'Tikiouine, Agadir’de tam izlenebilirlikle üretim ve dolum.' },
    ],
  },
  quality: {
    eyebrow: 'MOTORXIA OIL Kalite Sistemi',
    titlePrefix: 'Kalite',
    subtitle: 'Her MOTORXIA OIL partisi laboratuvardan teslimata kadar 4 sıkı kontrolden geçer.',
    steps: [
      { title: 'Seçim', desc: 'Sertifikalı tedarikçilerden özenle seçilmiş hammaddeler.' },
      { title: 'ASTM Lab Kontrolü', desc: 'Her partide penetrasyon, damlama noktası ve su direnci testi.' },
      { title: 'Depolama', desc: 'Nem ve tozdan korunan temiz ve kapalı depolama.' },
      { title: 'Teslimat', desc: 'Marakeş, Kazablanka, Rabat, Fes, Agadir ve Tanca’ya hızlı gönderim.' },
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
    eyebrow: 'Fas Sanayisi · Tikiouine, Agadir',
    title: 'Hakkımızda',
    heading: 'Fas’ta motor yağı üretimi ve dolumu',
    p1: 'Agadir Tikiouine sanayi bölgesinde yer alan MOTORXIA OIL tesisi, uluslararası standartlara uygun otomotiv ve endüstriyel yağların formülasyonunu, harmanlanmasını ve dolumunu gerçekleştirir.',
    p2: 'Her parti yüksek sıcaklıklara ve uzun yollara karşı güvenilir koruma sağlamak için sıkı laboratuvar testlerinden geçer.',
    bullets: [
      'Her üretim partisinde viskozite ve katkı kontrolü',
      'Uygun ambalajlar: 1L, 4L, 5L, 1Kg ve 5Kg',
      'EAN-13 barkod ile tekil izlenebilirlik',
    ],
  },
  contact: {
    eyebrow: 'MERKEZ VE TESİS',
    title: 'İletişim ve Konum',
    note: 'Tikiouine’deki tesisimizi ziyaret edin veya form üzerinden talebinizi iletin.',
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
    desc: 'Tikiouine, Agadir, Fas’ta yüksek performanslı otomotiv yağları üretimi ve dolumu.',
    linksTitle: 'Ürünlerimiz',
    contactTitle: 'İletişim ve Konum',
    location: 'Tikiouine, Agadir, Fas',
    slogan: 'Motorunuzu koruyan güç',
  },
};

export const TRANSLATIONS: Record<Language, SiteTranslations> = {
  fr: FR,
  ar: AR,
  en: EN,
  es: ES,
  de: DE,
  it: IT,
  pt: PT,
  tr: TR,
};

export function getTranslations(lang: Language): SiteTranslations {
  return TRANSLATIONS[lang] ?? FR;
}
