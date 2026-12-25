import type { Language } from '../i18n/translations';
export type { Language };
export type ProductCategory =
  | 'huiles-moteur'
  | 'huiles-boite'
  | 'graisses'
  | 'refroidissement'
  | 'atf';

export type ProductType = 'Essence' | 'Diesel' | 'Transmission' | 'Graisse';

export interface ShopProduct {
  id: string;
  barcode: string;
  name: string;
  subtitle: string;
  tagline: string;
  category: ProductCategory;
  types?: ProductType[];
  viscosity: string;
  badge: string;
  badgeColor: 'navy' | 'orange' | 'black' | 'red';
  catalogTitle?: string;
  catalogMeta?: string;
  catalogBadge?: string;
  bullets: string[];
  bulletsAr: string[];
  bulletsEn?: string[];
  performance: string;
  viscosityGrades: string;
  sizes: string[];
  price: number;
  priceRange: string;
  stock: 'Disponible' | 'Rupture';
  stockCount: number;
  monthlySales?: number;
  promoTag?: string;
  image: string;
  descriptionFr: string;
  descriptionAr: string;
  descriptionEn?: string;
}

export interface CityOption {
  id: string;
  labelFr: string;
  labelAr: string;
  labelEn: string;
  fee: number;
  eta: string;
}

export const STORE_INFO = {
  brand: 'STE BELHAJ SUD',
  slogan: 'La puissance qui protège votre moteur',
  whatsappNumber: '212661807680',
  phoneDisplay: '+212 661-807680',
  addressFr: 'N°1207, Tikiouine, Agadir, Maroc',
  addressAr: 'رقم 1207، تيكيوين، أكادير، المغرب',
  hoursFr: 'Lun - Sam : 08h30 - 18h30',
  hoursAr: 'الإثنين - السبت : 08:30 - 18:30',
  shippingBannerFr: 'Livraison partout au Maroc',
  shippingBannerAr: 'التوصيل لجميع مدن المغرب',
  freeDeliveryThreshold: 1000,
};

// Exact 12 products visible in the original motorxia-oil.vercel.app screenshot, in exact order
export const SCREENSHOT_PRODUCTS: ShopProduct[] = [
  {
    id: '10w40',
    barcode: '6111234510407',
    name: 'MOTORXIA OIL 10W-40',
    subtitle: 'API SN/CF ACEA C3 · SYNTHETIC',
    tagline: 'Huile moteur essence à haute performance',
    category: 'huiles-moteur',
    viscosity: '10W-40',
    badge: 'SYNTHETIC',
    badgeColor: 'navy',
    bullets: [
      'Protection maximale, performances supérieures',
      'Pour tous véhicules de tourisme, essence et diesel',
      'Économie de carburant, vidanges prolongées',
      'Compatible pot catalytique',
    ],
    bulletsAr: [
      'حماية قصوى وأداء عالي',
      'مناسب لسيارات البنزين والديزل',
      'اقتصاد في الوقود وفترات تغيير أطول',
      'متوافق مع المحول الحفاز',
    ],
    performance: 'API SN/CF · ACEA C3',
    viscosityGrades: '5W-30 / 5W-40 / 10W-30 / 10W-40',
    sizes: ['1L', '1.8L', '4L', '5L', '200L'],
    price: 0,
    priceRange: 'Prix sur demande',
    stock: 'Disponible',
    stockCount: 30,
    monthlySales: 412,
    promoTag: 'N°1 Vente',
    image: '/assets/motorxia/catalogue-10w40.png',
    descriptionFr:
      'Huile moteur semi-synthétique/synthétique haute performance pour véhicules de tourisme essence et diesel. Assure un démarrage facile à froid, une économie de carburant optimale et des intervalles de vidange prolongés.',
    descriptionAr:
      'زيت محرك عالي الأداء لسيارات البنزين والديزل، يضمن تشغيلاً سهلاً في البرد واقتصاداً في استهلاك الوقود.',
  },
  {
    id: '5w30',
    barcode: '6111234505301',
    name: 'MOTORXIA OIL 5W-30',
    subtitle: 'API SP ACEA C2/C3 · SEMI SYNTHETIC',
    tagline: 'Huile moteur essence dernière génération',
    category: 'huiles-moteur',
    viscosity: '5W-30',
    badge: 'SEMI SYNTHETIC',
    badgeColor: 'orange',
    bullets: [
      'Vidange longue durée, stabilité performance',
      'Protection maximale pour véhicules modernes',
      'Faibles émissions, moteurs à catalyseur',
      'Économie carburant, vidanges prolongées',
    ],
    bulletsAr: [
      'ثبات عالٍ وفترات تغيير طويلة',
      'حماية قصوى للسيارات الحديثة',
      'انبعاثات منخفضة ومتوافق مع FAP',
      'اقتصاد في استهلاك الوقود',
    ],
    performance: 'API SP · ACEA C2/C3',
    viscosityGrades: '5W-30 / 5W-40 / 10W-30 / 10W-40',
    sizes: ['1L', '1.8L', '4L', '5L', '200L'],
    price: 0,
    priceRange: 'Prix sur demande',
    stock: 'Disponible',
    stockCount: 35,
    monthlySales: 368,
    promoTag: 'Nouveau',
    image: '/assets/motorxia/catalogue-5w30.png',
    descriptionFr:
      'Huile moteur dernière génération à faibles émissions conforme API SP ACEA C2/C3. Idéale pour les moteurs modernes équipés de catalyseur ou filtre à particules.',
    descriptionAr:
      'زيت محرك من الجيل الجديد مطابق لمعيار API SP ACEA C2/C3 مثالي للمحركات الحديثة.',
  },
  {
    id: '20w50',
    barcode: '6111234520505',
    name: 'MOTORXIA OIL 20W-50',
    subtitle: 'CH-4/SJ · MINERAL',
    tagline: 'Huile moteur diesel moderne et ancien',
    category: 'huiles-moteur',
    viscosity: '20W-50',
    badge: 'MINERAL',
    badgeColor: 'black',
    bullets: [
      'Viscosité stable, base vierge',
      'Protection maximale moteurs diesel anciens et modernes',
      'Faibles émissions, haute performance',
      'Toutes conditions de conduite',
    ],
    bulletsAr: [
      'لزوجة ثابتة وزيت أساسي نقي',
      'حماية قصوى لمحركات الديزل القديمة والحديثة',
      'أداء عالٍ وانبعاثات منخفضة',
      'مناسب لجميع ظروف القيادة',
    ],
    performance: 'API CF-4/SG · MB 228.3 · Caterpillar ECF-2',
    viscosityGrades: '15W-40 / 20W-50 / 20W-40 / 25W-50',
    sizes: ['1L', '1.8L', '4L', '5L', '200L'],
    price: 0,
    priceRange: 'Prix sur demande',
    stock: 'Disponible',
    stockCount: 40,
    monthlySales: 334,
    promoTag: 'Populaire',
    image: '/assets/motorxia/catalogue-20w50.png',
    descriptionFr:
      'Huile moteur multigrade haute température recommandée pour moteurs anciens, taxis et longs trajets sous climat chaud. Excellente résistance contre l’évaporation.',
    descriptionAr:
      'زيت متعدد الدرجات مثالي للحرارة العالية والطاكسيات والمسافات الطويلة.',
  },
  {
    id: '15w40',
    barcode: '6111234515402',
    name: 'MOTORXIA OIL 15W-40',
    subtitle: 'CH-4/SJ · FULLY SYNTHETIC',
    tagline: 'Huile moteur diesel haute performance à vidange prolongée',
    category: 'huiles-moteur',
    viscosity: '15W-40',
    badge: 'SEMI SYNTHETIC',
    badgeColor: 'orange',
    bullets: [
      'Viscosité stable au cisaillement, base vierge',
      'Excellentes performances pour flottes et camions diesel',
      'Longue durée de vie moteur, longue distance',
      'Normes à faibles émissions, vidange prolongée',
    ],
    bulletsAr: [
      'لزوجة ثابتة ومقاومة عالية للضغط',
      'أداء ممتاز للشاحنات والأساطيل',
      'عمر أطول للمحرك في المسافات الطويلة',
      'انبعاثات منخفضة وفترات تغيير طويلة',
    ],
    performance: 'API CF-4/SG · MB 228.3 · Cummins CES 20071/20076/78 · MAN M3275',
    viscosityGrades: 'SAE 15W-40 / SAE 10W-40 / SAE 15W-50',
    sizes: ['1L', '1.8L', '4L', '5L', '200L'],
    price: 0,
    priceRange: 'Prix sur demande',
    stock: 'Disponible',
    stockCount: 30,
    monthlySales: 295,
    promoTag: 'Populaire',
    image: '/assets/motorxia/catalogue-15w40.png',
    descriptionFr:
      'Huile moteur diesel haute performance développée pour les véhicules utilitaires, camions et flottes commerciales à usage intensif.',
    descriptionAr:
      'زيت محرك ديزل عالي الأداء للشاحنات والمركبات التجارية والاستعمال المكثف.',
  },
  {
    id: 'sae40',
    barcode: '6111234500407',
    name: 'MOTORXIA OIL HD40 (SAE 40)',
    subtitle: 'CH-4/SJ · FULLY SYNTHETIC',
    tagline: 'Huile monograde utilitaires lourds & stationnaires',
    category: 'huiles-moteur',
    viscosity: 'SAE 40',
    badge: 'FULLY SYNTHETIC',
    badgeColor: 'navy',
    bullets: [
      'Transport général, carrières, terrassement & construction',
      'Moteurs diesel à aspiration naturelle et turbo léger',
      'Conforme API CH-4 pour moteurs stationnaires',
      'Conditions modérées à sévères',
    ],
    bulletsAr: [
      'النقل العام، المقالع، الأشغال العمومية والبناء',
      'محركات الديزل العادية والتيربو الخفيف',
      'مطابق لمعيار API CH-4 للمحركات الثابتة',
      'مناسب للظروف القاسية',
    ],
    performance: 'API CF/SF · MIL-L-2104E · MTU TYPE 1 · ACEA E2 · CAT TO-2 · MB 228.2',
    viscosityGrades: 'SAE 40 / SAE 50 / SAE 60',
    sizes: ['1L', '1.8L', '4L', '5L', '200L'],
    price: 0,
    priceRange: 'Prix sur demande',
    stock: 'Disponible',
    stockCount: 25,
    monthlySales: 260,
    promoTag: 'Classique',
    image: '/assets/motorxia/catalogue-hd40.png',
    descriptionFr:
      'Huile moteur monograde développée pour la lubrification des véhicules utilitaires lourds et moteurs diesel stationnaires sous conditions sévères.',
    descriptionAr:
      'زيت محرك أحادي الدرجة للمركبات الثقيلة والمحركات الثابتة في الظروف الصعبة.',
  },
  {
    id: 'hd50',
    barcode: '6111234500506',
    name: 'MOTORXIA OIL HD50 (SAE 50)',
    subtitle: 'CH-4/SJ · SEMI SYNTHETIC',
    tagline: 'Huile monograde pour moteurs diesel',
    category: 'huiles-moteur',
    viscosity: 'SAE 50',
    badge: 'SEMI SYNTHETIC',
    badgeColor: 'orange',
    bullets: [
      'Développée pour voitures anciennes et camions légers',
      'Adaptée à certains moteurs de camions lourds',
      'Lubrification économique à vidange standard',
      'Fiabilité reconnue en usage quotidien',
    ],
    bulletsAr: [
      'مطور للسيارات الكلاسيكية والشاحنات الخفيفة',
      'مناسب لبعض محركات الشاحنات الثقيلة',
      'تزييت اقتصادي بفترة تغيير قياسية',
      'موثوقية عالية في الاستعمال اليومي',
    ],
    performance: 'API CF/SF · MIL-L-2104E · MTU TYPE 1 · ACEA E2 · MB 228.2',
    viscosityGrades: 'SAE 40 / SAE 50 / SAE 60',
    sizes: ['1L', '1.8L', '4L', '5L', '200L'],
    price: 0,
    priceRange: 'Prix sur demande',
    stock: 'Disponible',
    stockCount: 35,
    image: '/assets/motorxia/catalogue-hd50.png',
    descriptionFr:
      'Huile monograde SAE 50 formulée pour moteurs diesel et essence exigeants offrant une excellente protection thermique sous fortes charges.',
    descriptionAr:
      'زيت أحادي الدرجة SAE 50 لحماية حرارية قوية تحت الضغط العالي.',
  },
  {
    id: 'atf',
    barcode: '6111234500018',
    name: 'MOTORXIA ATF DEX-VI',
    subtitle: 'DEX VI · DEX III · DEX II',
    tagline: 'Fluide haute performance pour transmissions automatiques',
    category: 'atf',
    viscosity: 'ATF',
    badge: 'SYNTHETIC / SEMI',
    badgeColor: 'red',
    bullets: [
      'Changements de vitesse plus doux et vibrations réduites',
      'Pour véhicules 2006+ (y compris Hydra-Matic)',
      'Excellente stabilité à la chaleur et à l’oxydation',
      'Rétrocompatible Dexron-III (H), IIE, IIF',
    ],
    bulletsAr: [
      'تبديل سرعات أكثر سلاسة واهتزازات أقل',
      'مناسب لسيارات 2006 فما فوق',
      'ثبات ممتاز ضد الحرارة والأكسدة',
      'متوافق مع Dexron III و II',
    ],
    performance: 'DEX VI · DEX III · DEX II',
    viscosityGrades: 'Hydra-Matic / Transmissions Automatiques',
    sizes: ['1L', '1.8L', '4L', '5L', '200L'],
    price: 0,
    priceRange: 'Prix sur demande',
    stock: 'Disponible',
    stockCount: 25,
    image: '/assets/motorxia/catalogue-atf.png',
    descriptionFr:
      'Spécification actuelle des fluides pour transmissions automatiques garantissant des passages de vitesse doux, une meilleure économie et des vidanges espacées.',
    descriptionAr:
      'زيت ناقل الحركة الأوتوماتيكي عالي الجودة لضمان سلاسة تبديل السرعات وحماية العلبة.',
  },
  {
    id: 'graisse',
    barcode: '6111234500025',
    name: 'MOTORXIA CALCIUM GREASE MP3',
    subtitle: 'SAVON DE CALCIUM · MULTI-USAGE',
    tagline: 'Graisse multi-usage résistante à l’eau',
    category: 'graisses',
    viscosity: 'NLGI 2',
    badge: 'SEMI / MINERAL',
    badgeColor: 'navy',
    bullets: [
      'Base savon de calcium de haute qualité',
      'Bonne résistance à l’eau et à l’humidité',
      'Applications de lubrification générale',
      'Environnements humides à température modérée',
    ],
    bulletsAr: [
      'أساس صابون الكالسيوم عالي الجودة',
      'مقاومة ممتازة للماء والرطوبة',
      'مناسب للتشحيم العام',
      'مثالي للبيئات الرطبة',
    ],
    performance: 'Résistance eau & lubrification générale',
    viscosityGrades: 'NLGI 000 / 00 / 0 / 1 / 2 / 3',
    sizes: ['500g', '1Kg', '5Kg', '15Kg', '180Kg'],
    price: 0,
    priceRange: 'Prix sur demande',
    stock: 'Disponible',
    stockCount: 30,
    image: '/assets/motorxia/catalogue-mp3.png',
    descriptionFr:
      'Graisse multi-usage à base de savon de calcium de haute qualité, offrant une bonne résistance à l’eau pour applications industrielles et automobiles.',
    descriptionAr:
      'شحم متعدد الاستعمالات مقاوم للماء للاستخدامات الصناعية والسيارات.',
  },
  {
    id: 'graisse-ep3',
    barcode: '6111234500032',
    name: 'MOTORXIA CALCIUM GREASE EP3',
    subtitle: 'ADDITIFS EP3 · FULLY SYNTHETIC',
    tagline: 'Graisse multi-usage haute charge & anti-usure',
    category: 'graisses',
    viscosity: 'EP3',
    badge: 'FULLY SYNTHETIC',
    badgeColor: 'navy',
    bullets: [
      'Savon de calcium + additifs Extrême Pression (EP3)',
      'Capacité de charge élevée et protection anti-usure',
      'Bonne résistance à l’eau',
      'Environnements humides à température modérée',
    ],
    bulletsAr: [
      'صابون الكالسيوم مع إضافات الضغط العالي EP3',
      'قدرة تحمل عالية وحماية ضد التآكل',
      'مقاومة جيدة للماء',
      'مناسب للأعمال الشاقة',
    ],
    performance: 'EP3 — anti-usure renforcée & forte charge',
    viscosityGrades: 'NLGI 000 / 00 / 0 / 1 / 2 / 3',
    sizes: ['500g', '1Kg', '5Kg', '15Kg', '180Kg'],
    price: 0,
    priceRange: 'Prix sur demande',
    stock: 'Disponible',
    stockCount: 35,
    image: '/assets/motorxia/catalogue-ep3.png',
    descriptionFr:
      'Graisse formulée avec un savon de calcium de haute qualité et des additifs EP3 pour une protection renforcée contre l’usure sous fortes charges.',
    descriptionAr:
      'شحم معزز بإضافات EP3 لحماية فائقة ضد التآكل وتحت الأحمال العالية.',
  },
  {
    id: 'graisse-ep2',
    barcode: '6111234500049',
    name: 'MOTORXIA CALCIUM GREASE EP2',
    subtitle: 'SAVON DE CALCIUM · ADDITIFS EP2',
    tagline: 'Graisse multi-usage lisse extrême pression',
    category: 'graisses',
    viscosity: 'EP2',
    badge: 'HAUTE TEMP',
    badgeColor: 'red',
    bullets: [
      'Texture lisse de type beurre + additifs EP2',
      'Bonne résistance à l’eau et à l’humidité',
      'Capacité de charge améliorée',
      'Protection supplémentaire contre l’usure',
    ],
    bulletsAr: [
      'قوام ناعم مع إضافات الضغط العالي EP2',
      'مقاومة عالية للماء والرطوبة',
      'تحمل ممتاز للأحمال',
      'حماية إضافية ضد التآكل',
    ],
    performance: 'EP2 — Extrême pression & résistance eau',
    viscosityGrades: 'NLGI 000 / 00 / 0 / 1 / 2 / 3',
    sizes: ['500g', '1Kg', '5Kg', '15Kg', '180Kg'],
    price: 0,
    priceRange: 'Prix sur demande',
    stock: 'Disponible',
    stockCount: 40,
    image: '/assets/motorxia/catalogue-ep2.png',
    descriptionFr:
      'Graisse multi-usage lisse de type beurre avec additifs extrême pression EP2 offrant une protection durable dans les environnements humides.',
    descriptionAr:
      'شحم ناعم متعدد الاستعمالات بإضافات EP2 للبيئات الرطبة والمجهدة.',
  },
  {
    id: '10w40-200l',
    barcode: '6111234510414',
    name: 'MOTORXIA OIL 10W-40 (200L)',
    subtitle: 'API SN/CF ACEA C3 · FORMAT PRO',
    tagline: 'Fût industriel pour garages et flottes',
    category: 'huiles-moteur',
    viscosity: '10W-40',
    badge: 'FÛT 200L',
    badgeColor: 'navy',
    bullets: [
      'Performances supérieures à la norme API SN',
      'Protection maximale moteurs à catalyseur',
      'Économie de carburant et vidanges prolongées',
      'Compatible essence sans plomb et gasoil',
    ],
    bulletsAr: [
      'أداء يفوق معيار API SN',
      'حماية قصوى للمحركات المزودة بالمحول الحفاز',
      'اقتصاد في الوقود وتغيير زيت متباعد',
      'مناسب للكراجات والأساطيل',
    ],
    performance: 'API SN PLUS · MB 229.31/229.51/229.52 · BMW LL-04 · VW 504/507',
    viscosityGrades: '5W-30 / 5W-40 / 10W-30 / 10W-40',
    sizes: ['200L'],
    price: 0,
    priceRange: 'Prix sur demande',
    stock: 'Disponible',
    stockCount: 12,
    image: '/assets/motorxia/catalogue-10w40-200l.png',
    descriptionFr:
      'Format professionnel en fût de 200L destiné aux garages, stations de vidange et gestionnaires de flottes exigeant fiabilité et rentabilité.',
    descriptionAr:
      'برميل 200 لتر مخصص للكراجات ومحطات تبديل الزيت والأساطيل المهنية.',
  },
  {
    id: 'hydraulics-iso-vg',
    barcode: '6111234500681',
    name: 'MOTORXIA HYDRAULICS ISO VG',
    subtitle: 'FLUIDE HYDRAULIQUE HAUTE PRESSION',
    tagline: 'Systèmes hydrauliques industriels & mobiles',
    category: 'huiles-boite',
    viscosity: 'ISO VG',
    badge: 'HYDRAULIQUE',
    badgeColor: 'black',
    bullets: [
      'Excellente protection anti-usure des pompes',
      'Inhibiteurs contre la corrosion et l’eau',
      'Longue durée de vie du fluide',
      'Fonctionnement fiable haute pression',
    ],
    bulletsAr: [
      'حماية ممتازة لمضخات الهيدروليك من التآكل',
      'مضاد للصدأ وتأثيرات الماء',
      'عمر طويل للسائل الهيدروليكي',
      'أداء موثوق تحت الضغط العالي',
    ],
    performance: 'Anti-usure · Anti-corrosion · Haute pression',
    viscosityGrades: 'ISO VG 32 / 46 / 68',
    sizes: ['20L', '25L', '200L'],
    price: 0,
    priceRange: 'Prix sur demande',
    stock: 'Disponible',
    stockCount: 20,
    image: '/assets/motorxia/catalogue-hydraulics.png',
    descriptionFr:
      'Gamme premium de fluides hydrauliques conçue pour systèmes industriels et équipements mobiles opérant à haute pression.',
    descriptionAr:
      'زيت هيدروليك عالي الجودة للمعدات الصناعية والمتنقلة ذات الضغط العالي.',
  },
];

export const CATEGORY_CARDS: Array<{
  id: ProductCategory;
  title: string;
  desc: string;
  icon: 'oil' | 'gear' | 'grease' | 'coolant' | 'atf';
}> = [
  {
    id: 'huiles-moteur',
    title: 'Huiles Moteur',
    desc: 'SAE 40, 5W-30, 10W-40, 15W-40, 20W-50, HD50',
    icon: 'oil',
  },
  {
    id: 'huiles-boite',
    title: 'Huiles Boîte',
    desc: 'Transmissions manuelles & ponts',
    icon: 'gear',
  },
  {
    id: 'graisses',
    title: 'Graisses',
    desc: 'MP3, EP2, EP3 multi-usages',
    icon: 'grease',
  },
  {
    id: 'refroidissement',
    title: 'Liquide Refroidissement',
    desc: 'Protection anti-surchauffe',
    icon: 'coolant',
  },
  {
    id: 'atf',
    title: 'ATF',
    desc: 'Transmission automatique & DEX-VI',
    icon: 'atf',
  },
];

export const WHY_LEFT = [
  { id: 'w1', text: 'Produit 100% authentique, distributeur agréé.' },
  { id: 'w2', text: 'Stock toujours disponible à Tikiouine, Agadir, sans attente.' },
  { id: 'w3', text: 'Qualité constante garantie — Normes API, OEM, ACEA, JASO.' },
];

export const WHY_RIGHT = [
  { id: 'w4', text: 'Large gamme pour voitures, camions et véhicules Off-Road.' },
  { id: 'w5', text: 'Adapté au climat du Maroc : protection et performance sur longs trajets.' },
  { id: 'w6', text: 'Prix juste et haute qualité, le meilleur rapport qualité-prix.' },
];

export const PILLARS = [
  {
    num: '01.',
    title: 'Qualité',
    desc: 'Formulations agréées conformes aux normes ACEA, API SN et constructeurs automobiles.',
  },
  {
    num: '02.',
    title: 'Protection',
    desc: 'Forte réduction de l’usure, des dépôts et de l’oxydation interne du moteur.',
  },
  {
    num: '03.',
    title: 'Performance',
    desc: 'Viscosité stable du démarrage à froid jusqu’aux longs trajets.',
  },
  {
    num: '04.',
    title: 'Distributeur agréé au Maroc',
    desc: 'Distribution agréée à Tikiouine, Agadir avec traçabilité complète.',
  },
];

export const CITY_OPTIONS: CityOption[] = [
  { id: 'marrakech-express', labelFr: 'Marrakech centre', labelAr: 'مراكش الوسط', labelEn: 'Marrakech center', fee: 20, eta: '2 – 4h' },
  { id: 'marrakech-free', labelFr: 'Marrakech centre (Retrait)', labelAr: 'مراكش الوسط (استلام)', labelEn: 'Marrakech center (Pickup)', fee: 0, eta: 'Immédiat' },
  { id: 'hors-marrakech', labelFr: 'Hors Marrakech', labelAr: 'خارج مراكش', labelEn: 'Outside Marrakech', fee: 50, eta: '24h' },
  { id: 'casablanca', labelFr: 'Casablanca', labelAr: 'الدار البيضاء', labelEn: 'Casablanca', fee: 100, eta: '24 – 48h' },
  { id: 'agadir', labelFr: 'Agadir', labelAr: 'أكادير', labelEn: 'Agadir', fee: 100, eta: '24h' },
  { id: 'tanger', labelFr: 'Tanger', labelAr: 'طنجة', labelEn: 'Tangier', fee: 150, eta: '48h' },
  { id: 'fes', labelFr: 'Fès', labelAr: 'فاس', labelEn: 'Fes', fee: 150, eta: '48h' },
];

export const PRODUCT_EN_COPY: Record<
  string,
  { tagline: string; description: string; bullets: string[] }
> = {
  '10w40': {
    tagline: 'High-performance gasoline and diesel engine oil',
    description:
      'High-performance synthetic/semi-synthetic engine oil for gasoline and diesel passenger vehicles. Ensures easy cold starts, optimal fuel economy, and extended drain intervals.',
    bullets: [
      'Maximum protection and superior performance',
      'For all gasoline and diesel passenger cars',
      'Fuel economy and extended oil change intervals',
      'Catalytic converter compatible',
    ],
  },
  '5w30': {
    tagline: 'Next-generation gasoline engine oil',
    description:
      'Low-emission next-generation engine oil compliant with API SP ACEA C2/C3. Ideal for modern engines fitted with catalytic converters or particulate filters.',
    bullets: [
      'Long-drain stability and consistent performance',
      'Maximum protection for modern vehicles',
      'Low emissions and catalytic converter safe',
      'Improved fuel economy and longer intervals',
    ],
  },
  '20w50': {
    tagline: 'Modern and classic diesel engine oil',
    description:
      'High-temperature multigrade engine oil recommended for older engines, taxis, and long journeys in hot climates. Excellent resistance to oil evaporation.',
    bullets: [
      'Stable viscosity with virgin base oil',
      'Maximum protection for older and modern diesel engines',
      'Low emissions and strong performance',
      'Suited for all driving conditions',
    ],
  },
  '15w40': {
    tagline: 'Extended-drain high-performance diesel engine oil',
    description:
      'High-performance diesel engine oil developed for commercial vehicles, heavy trucks, and intensive fleet operations.',
    bullets: [
      'Shear-stable viscosity with virgin base oil',
      'Excellent performance for diesel fleets and trucks',
      'Extended engine life on long hauls',
      'Low-emission formulation with extended drain intervals',
    ],
  },
  sae40: {
    tagline: 'Monograde oil for heavy-duty & stationary engines',
    description:
      'Monograde engine oil formulated for heavy commercial vehicles and stationary diesel engines operating under severe conditions.',
    bullets: [
      'General transport, quarries, earthmoving & construction',
      'Naturally aspirated and lightly turbocharged diesel engines',
      'Compliant with API CH-4 for stationary engines',
      'Moderate to severe operating conditions',
    ],
  },
  hd50: {
    tagline: 'Monograde oil for diesel engines',
    description:
      'SAE 50 monograde oil formulated for demanding diesel and gasoline engines, delivering strong thermal protection under heavy loads.',
    bullets: [
      'Developed for classic cars and light trucks',
      'Suitable for select heavy-duty truck engines',
      'Economical lubrication with standard drain intervals',
      'Proven reliability in daily operation',
    ],
  },
  atf: {
    tagline: 'High-performance automatic transmission fluid',
    description:
      'Modern automatic transmission fluid specification ensuring smooth gear shifts, improved efficiency, and extended drain intervals.',
    bullets: [
      'Smoother gear shifts and reduced vibrations',
      'For 2006+ vehicles (including Hydra-Matic)',
      'Excellent heat and oxidation stability',
      'Backward compatible with Dexron-III (H), IIE, IIF',
    ],
  },
  graisse: {
    tagline: 'Water-resistant multi-purpose grease',
    description:
      'High-quality calcium soap multi-purpose grease offering strong water resistance for automotive and industrial applications.',
    bullets: [
      'High-quality calcium soap base',
      'Good resistance to water and moisture',
      'General-purpose lubrication applications',
      'Humid environments at moderate temperatures',
    ],
  },
  'graisse-ep3': {
    tagline: 'Heavy-load & anti-wear multi-purpose grease',
    description:
      'Formulated with high-quality calcium soap and EP3 additives for reinforced wear protection under heavy loads.',
    bullets: [
      'Calcium soap with Extreme Pressure (EP3) additives',
      'High load capacity and anti-wear protection',
      'Good water resistance',
      'Humid environments at moderate temperatures',
    ],
  },
  'graisse-ep2': {
    tagline: 'Smooth extreme-pressure multi-purpose grease',
    description:
      'Smooth buttery multi-purpose grease with extreme-pressure EP2 additives for durable protection in humid environments.',
    bullets: [
      'Smooth butter-like texture with EP2 additives',
      'Good resistance to water and moisture',
      'Enhanced load-carrying capacity',
      'Extra protection against wear',
    ],
  },
  '10w40-200l': {
    tagline: 'Industrial drum for workshops and fleets',
    description:
      'Professional 200L drum format built for garages, oil-change stations, and fleet managers demanding reliability and cost efficiency.',
    bullets: [
      'Performance exceeding API SN requirements',
      'Maximum protection for catalyst-equipped engines',
      'Fuel economy and extended oil change intervals',
      'Compatible with unleaded gasoline and diesel',
    ],
  },
  'hydraulics-iso-vg': {
    tagline: 'Industrial & mobile hydraulic systems fluid',
    description:
      'Premium hydraulic fluid range designed for industrial systems and mobile equipment operating under high pressure.',
    bullets: [
      'Excellent anti-wear protection for pumps',
      'Inhibitors against corrosion and water',
      'Long hydraulic fluid service life',
      'Reliable high-pressure operation',
    ],
  },
  '5w40-prime': {
    tagline: 'Extreme-protection synthetic engine oil',
    description:
      'MOTORXIA PRIME 5W-40 synthetic engine oil engineered to deliver maximum protection for modern gasoline and diesel engines.',
    bullets: [
      'High thermal stability synthetic formula',
      'Maximum protection for modern gasoline & diesel',
      'Enhanced engine cleanliness and low wear',
      'Extended oil change intervals',
    ],
  },
  '10w50': {
    tagline: 'High-temperature oil for intensive driving',
    description:
      'MOTORXIA 10W-50 provides extreme high-temperature protection for demanding gasoline engines, sporty driving, and hot climates.',
    bullets: [
      'Ultra-resistant lubricating film at high temperatures',
      'Ideal for sporty engines and hot climates',
      'Shear-resistant with reduced oil consumption',
      'Compliant with API SP · JASO MA2',
    ],
  },
  '80w90': {
    tagline: 'Extreme-pressure oil for manual gearboxes & axles',
    description:
      'MOTORXIA 80W-90 gear and axle oil compliant with API GL-5 EP for durable protection of manual transmissions under heavy loads.',
    bullets: [
      'Extreme-pressure (EP) gear protection',
      'Smooth and quiet gear shifting',
      'High oxidation and shear resistance',
      'For manual gearboxes, axles, and differentials',
    ],
  },
  coolant: {
    tagline: 'Ready-to-use radiator protection formula',
    description:
      'Ready-to-use MOTORXIA OIL coolant providing optimal protection against overheating, corrosion, and scale buildup.',
    bullets: [
      'Durable protection against engine overheating',
      'Anti-corrosion and anti-scale radiator protection',
      'Ready-to-use formula, no dilution needed',
      'Compatible with gasoline and diesel vehicles',
    ],
  },
};

export const PRODUCT_AR_TAGLINES: Record<string, string> = {
  '10w40': 'زيت محرك عالي الأداء للبنزين والديزل',
  '5w30': 'زيت محرك بنزين من الجيل الجديد',
  '20w50': 'زيت محرك ديزل حديث وكلاسيكي',
  '15w40': 'زيت محرك ديزل عالي الأداء بفترات تغيير طويلة',
  sae40: 'زيت أحادي الدرجة للمركبات الثقيلة والمحركات الثابتة',
  hd50: 'زيت أحادي الدرجة لمحركات الديزل',
  atf: 'سائل عالي الأداء لناقل الحركة الأوتوماتيكي',
  graisse: 'شحم متعدد الاستعمالات مقاوم للماء',
  'graisse-ep3': 'شحم للأحمال العالية ومقاومة التآكل',
  'graisse-ep2': 'شحم ناعم للضغط العالي متعدد الاستعمالات',
  '10w40-200l': 'برميل صناعي للكراجات والأساطيل',
  'hydraulics-iso-vg': 'سائل لأنظمة الهيدروليك الصناعية والمتنقلة',
  '5w40-prime': 'زيت محرك اصطناعي بحماية قصوى',
  '10w50': 'زيت للحرارة العالية والقيادة المكثفة',
  '80w90': 'زيت ضغط عالٍ لعلب السرعة اليدوية والمحاور',
  coolant: 'تركيبة جاهزة للاستعمال لحماية الرادياتير',
};

export function getProductBullets(product: ShopProduct, lang: Language): string[] {
  if (lang === 'ar') return product.bulletsAr;
  if (lang !== 'fr') {
    return product.bulletsEn ?? PRODUCT_EN_COPY[product.id]?.bullets ?? product.bullets;
  }
  return product.bullets;
}

export function getProductDescription(product: ShopProduct, lang: Language): string {
  if (lang === 'ar') return product.descriptionAr;
  if (lang !== 'fr') {
    return (
      product.descriptionEn ??
      PRODUCT_EN_COPY[product.id]?.description ??
      product.descriptionFr
    );
  }
  return product.descriptionFr;
}

export function getProductTagline(product: ShopProduct, lang: Language): string {
  if (lang === 'ar') return PRODUCT_AR_TAGLINES[product.id] ?? product.tagline;
  if (lang !== 'fr') return PRODUCT_EN_COPY[product.id]?.tagline ?? product.tagline;
  return product.tagline;
}

export function getCityLabel(city: CityOption, lang: Language): string {
  if (lang === 'ar') return city.labelAr;
  if (lang === 'fr') return city.labelFr;
  return city.labelEn;
}

const PRODUCT_BADGE_MAP: Record<string, { fr: string; ar: string; en: string }> = {
  SYNTHETIC: { fr: 'SYNTHÉTIQUE', ar: 'اصطناعي', en: 'SYNTHETIC' },
  'SEMI SYNTHETIC': { fr: 'SEMI-SYNTHÉTIQUE', ar: 'نصف اصطناعي', en: 'SEMI-SYNTHETIC' },
  MINERAL: { fr: 'MINÉRALE', ar: 'معدني', en: 'MINERAL' },
  'FULLY SYNTHETIC': { fr: '100% SYNTHÉTIQUE', ar: 'اصطناعي بالكامل', en: 'FULLY SYNTHETIC' },
  'SYNTHETIC / SEMI': { fr: 'SYNTHÉTIQUE / SEMI', ar: 'اصطناعي / نصف اصطناعي', en: 'SYNTHETIC / SEMI' },
  'SEMI / MINERAL': { fr: 'SEMI / MINÉRALE', ar: 'نصف اصطناعي / معدني', en: 'SEMI / MINERAL' },
  'HAUTE TEMP': { fr: 'HAUTE TEMP', ar: 'حرارة عالية', en: 'HIGH TEMP' },
  'FÛT 200L': { fr: 'FÛT 200L', ar: 'برميل 200 لتر', en: '200L DRUM' },
  HYDRAULIQUE: { fr: 'HYDRAULIQUE', ar: 'هيدروليك', en: 'HYDRAULIC' },
  "PRÊT À L'EMPLOI": { fr: "PRÊT À L'EMPLOI", ar: 'جاهز للاستعمال', en: 'READY TO USE' },
};

const PRODUCT_SUBTITLE_MAP: Record<string, { fr: string; ar: string; en: string }> = {
  'API SN/CF ACEA C3 · SYNTHETIC': { fr: 'API SN/CF ACEA C3 · SYNTHÉTIQUE', ar: 'API SN/CF ACEA C3 · اصطناعي', en: 'API SN/CF ACEA C3 · SYNTHETIC' },
  'API SP ACEA C2/C3 · SEMI SYNTHETIC': { fr: 'API SP ACEA C2/C3 · SEMI-SYNTHÉTIQUE', ar: 'API SP ACEA C2/C3 · نصف اصطناعي', en: 'API SP ACEA C2/C3 · SEMI-SYNTHETIC' },
  'CH-4/SJ · MINERAL': { fr: 'CH-4/SJ · MINÉRALE', ar: 'CH-4/SJ · معدني', en: 'CH-4/SJ · MINERAL' },
  'CH-4/SJ · FULLY SYNTHETIC': { fr: 'CH-4/SJ · 100% SYNTHÉTIQUE', ar: 'CH-4/SJ · اصطناعي بالكامل', en: 'CH-4/SJ · FULLY SYNTHETIC' },
  'CH-4/SJ · SEMI SYNTHETIC': { fr: 'CH-4/SJ · SEMI-SYNTHÉTIQUE', ar: 'CH-4/SJ · نصف اصطناعي', en: 'CH-4/SJ · SEMI-SYNTHETIC' },
  'SAVON DE CALCIUM · MULTI-USAGE': { fr: 'SAVON DE CALCIUM · MULTI-USAGE', ar: 'صابون الكالسيوم · متعدد الاستعمالات', en: 'CALCIUM SOAP · MULTI-PURPOSE' },
  'ADDITIFS EP3 · FULLY SYNTHETIC': { fr: 'ADDITIFS EP3 · 100% SYNTHÉTIQUE', ar: 'إضافات EP3 · اصطناعي بالكامل', en: 'EP3 ADDITIVES · FULLY SYNTHETIC' },
  'SAVON DE CALCIUM · ADDITIFS EP2': { fr: 'SAVON DE CALCIUM · ADDITIFS EP2', ar: 'صابون الكالسيوم · إضافات EP2', en: 'CALCIUM SOAP · EP2 ADDITIVES' },
  'API SN/CF ACEA C3 · FORMAT PRO': { fr: 'API SN/CF ACEA C3 · FORMAT PRO', ar: 'API SN/CF ACEA C3 · حجم مهني', en: 'API SN/CF ACEA C3 · PRO FORMAT' },
  'FLUIDE HYDRAULIQUE HAUTE PRESSION': { fr: 'FLUIDE HYDRAULIQUE HAUTE PRESSION', ar: 'سائل هيدروليك للضغط العالي', en: 'HIGH-PRESSURE HYDRAULIC FLUID' },
  'PROTECTION ANTI-SURCHAUFFE & ANTI-CORROSION': { fr: 'PROTECTION ANTI-SURCHAUFFE & ANTI-CORROSION', ar: 'حماية ضد الحرارة والتآكل', en: 'ANTI-OVERHEATING & ANTI-CORROSION PROTECTION' },
};

const PRODUCT_PERF_MAP: Record<string, { fr: string; ar: string; en: string }> = {
  'Résistance eau & lubrification générale': {
    fr: 'Résistance eau & lubrification générale',
    ar: 'مقاومة للماء وتشحيم عام',
    en: 'Water resistance & general lubrication',
  },
  'EP3 — anti-usure renforcée & forte charge': {
    fr: 'EP3 — anti-usure renforcée & forte charge',
    ar: 'EP3 — حماية معززة ضد التآكل والأحمال العالية',
    en: 'EP3 — reinforced anti-wear & heavy load',
  },
  'EP2 — Extrême pression & résistance eau': {
    fr: 'EP2 — Extrême pression & résistance eau',
    ar: 'EP2 — ضغط عالٍ ومقاومة للماء',
    en: 'EP2 — Extreme pressure & water resistance',
  },
  'Anti-usure · Anti-corrosion · Haute pression': {
    fr: 'Anti-usure · Anti-corrosion · Haute pression',
    ar: 'مضاد للتآكل · مضاد للصدأ · ضغط عالٍ',
    en: 'Anti-wear · Anti-corrosion · High pressure',
  },
  'Anti-surchauffe · Anti-corrosion · Anti-tartre': {
    fr: 'Anti-surchauffe · Anti-corrosion · Anti-tartre',
    ar: 'مضاد للسخونة · مضاد للصدأ · مضاد للترسبات',
    en: 'Anti-overheating · Anti-corrosion · Anti-scale',
  },
};

const PRODUCT_GRADES_MAP: Record<string, { fr: string; ar: string; en: string }> = {
  'Hydra-Matic / Transmissions Automatiques': {
    fr: 'Hydra-Matic / Transmissions Automatiques',
    ar: 'Hydra-Matic / علب السرعة الأوتوماتيكية',
    en: 'Hydra-Matic / Automatic Transmissions',
  },
};

export function getProductBadge(badge: string, lang: Language): string {
  const entry = PRODUCT_BADGE_MAP[badge];
  if (!entry) return badge;
  if (lang === 'ar') return entry.ar;
  if (lang === 'fr') return entry.fr;
  return entry.en;
}

export function getProductSubtitle(subtitle: string, lang: Language): string {
  const entry = PRODUCT_SUBTITLE_MAP[subtitle];
  if (!entry) return subtitle;
  if (lang === 'ar') return entry.ar;
  if (lang === 'fr') return entry.fr;
  return entry.en;
}

export function getProductPerformance(perf: string, lang: Language): string {
  const entry = PRODUCT_PERF_MAP[perf];
  if (!entry) return perf;
  if (lang === 'ar') return entry.ar;
  if (lang === 'fr') return entry.fr;
  return entry.en;
}

export function getProductViscosityGrades(grades: string, lang: Language): string {
  const entry = PRODUCT_GRADES_MAP[grades];
  if (!entry) return grades;
  if (lang === 'ar') return entry.ar;
  if (lang === 'fr') return entry.fr;
  return entry.en;
}

export function formatMAD(amount: number): string {
  return `${Math.round(amount).toLocaleString('fr-FR')} DH`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function calculateDeliveryFee(cityId: string, subtotal: number): {
  rawFee: number;
  finalFee: number;
  isFreeByThreshold: boolean;
} {
  const city = CITY_OPTIONS.find((c) => c.id === cityId) ?? CITY_OPTIONS[0];
  const isFreeByThreshold = subtotal >= STORE_INFO.freeDeliveryThreshold;
  return {
    rawFee: city.fee,
    finalFee: isFreeByThreshold ? 0 : city.fee,
    isFreeByThreshold,
  };
}

// Additional 4 products appearing on Page 2 (Nos Produits) alongside the 12 homepage cards
export const CATALOG_EXTRA_PRODUCTS: ShopProduct[] = [
  {
    id: '5w40-prime',
    barcode: '6111234505400',
    name: 'MOTORXIA PRIME 5W-40',
    catalogTitle: 'MOTORXIA PRIME 5W-40',
    catalogMeta: 'Synthétique · Protection Extrême · Essence & Diesel',
    subtitle: 'API SP / SN / SJ · SN / ACEA · OEM · JASO',
    tagline: 'Huile moteur synthétique protection extrême',
    category: 'huiles-moteur',
    types: ['Essence', 'Diesel'],
    viscosity: '5W-40',
    badge: 'SYNTHETIC',
    badgeColor: 'navy',
    bullets: [
      'Formulation synthétique haute stabilité thermique',
      'Protection maximale essence & diesel modernes',
      'Propreté moteur renforcée et faible usure',
      'Intervalles de vidange prolongés',
    ],
    bulletsAr: [
      'تركيبة اصطناعية بثبات حراري عالٍ',
      'حماية قصوى لمحركات البنزين والديزل الحديثة',
      'نظافة عالية للمحرك وتقليل التآكل',
      'فترات تغيير زيت أطول',
    ],
    performance: 'API SP / SN / SJ · SN / ACEA · OEM · JASO',
    viscosityGrades: '5W-40',
    sizes: ['1L', '4L', '5L'],
    price: 0,
    priceRange: 'Prix sur demande',
    stock: 'Disponible',
    stockCount: 32,
    image: '/assets/motorxia/bottle-5w40.jpg',
    descriptionFr:
      'Huile moteur synthétique MOTORXIA PRIME 5W-40 conçue pour offrir une protection maximale aux moteurs essence et diesel de dernière génération.',
    descriptionAr:
      'زيت محرك اصطناعي MOTORXIA PRIME 5W-40 يوفر حماية قصوى لمحركات البنزين والديزل الحديثة.',
  },
  {
    id: '10w50',
    barcode: '6111234510506',
    name: 'MOTORXIA 10W-50',
    catalogTitle: 'MOTORXIA 10W-50',
    catalogMeta: 'Protection Extrême · Haute Température · Essence & Sport/Confort',
    subtitle: 'API SP · JASO MA2',
    tagline: 'Huile haute température pour conduite intensive',
    category: 'huiles-moteur',
    types: ['Essence'],
    viscosity: '10W-50',
    badge: 'SYNTHETIC',
    badgeColor: 'navy',
    bullets: [
      'Film lubrifiant ultra-résistant à haute température',
      'Idéal moteurs sportifs et climat chaud',
      'Anti-cisaillement et réduction de consommation d’huile',
      'Conforme API SP · JASO MA2',
    ],
    bulletsAr: [
      'طبقة تزييت مقاومة للحرارة العالية',
      'مثالي للمحركات الرياضية والأجواء الحارة',
      'يقلل من استهلاك الزيت ويحمي من التآكل',
      'مطابق لمعيار API SP · JASO MA2',
    ],
    performance: 'API SP · JASO MA2',
    viscosityGrades: '10W-50',
    sizes: ['1L', '4L', '5L'],
    price: 0,
    priceRange: 'Prix sur demande',
    stock: 'Disponible',
    stockCount: 28,
    image: '/assets/motorxia/bottle-10w50.jpg',
    descriptionFr:
      'MOTORXIA 10W-50 offre une protection extrême à haute température pour moteurs essence exigeants, conduite sportive et longs trajets sous forte chaleur.',
    descriptionAr:
      'زيت MOTORXIA 10W-50 لحماية فائقة في الحرارة العالية والقيادة الرياضية والمسافات الطويلة.',
  },
  {
    id: '80w90',
    barcode: '6111234580904',
    name: 'MOTORXIA 80W-90',
    catalogTitle: 'MOTORXIA 80W-90',
    catalogMeta: 'Huile Boîte & Pont · Transmission Manuelle',
    catalogBadge: '80W-90',
    subtitle: 'API GL-5 · EP',
    tagline: 'Huile extrême pression pour boîtes manuelles & ponts',
    category: 'huiles-boite',
    types: ['Transmission'],
    viscosity: '80W-90',
    badge: '80W-90',
    badgeColor: 'black',
    bullets: [
      'Protection extrême pression (EP) des engrenages',
      'Passages de vitesses fluides et silencieux',
      'Haute résistance à l’oxydation et au cisaillement',
      'Pour boîtes manuelles, ponts et différentiels',
    ],
    bulletsAr: [
      'حماية الضغط العالي للتروس والمسننات',
      'تبديل سرعات سلس وهادئ',
      'مقاومة عالية للأكسدة',
      'لعلب السرعة اليدوية والمحاور الخلفية',
    ],
    performance: 'API GL-5 · EP',
    viscosityGrades: '80W-90',
    sizes: ['1L', '5L'],
    price: 0,
    priceRange: 'Prix sur demande',
    stock: 'Disponible',
    stockCount: 26,
    image: '/assets/motorxia/bottle-5w40.jpg',
    descriptionFr:
      'Huile boîte de vitesses et pont MOTORXIA 80W-90 conforme API GL-5 EP pour une protection durable des transmissions manuelles soumises à fortes charges.',
    descriptionAr:
      'زيت علبة السرعة والمحاور MOTORXIA 80W-90 مطابق لمعيار API GL-5 EP لحماية المسننات.',
  },
  {
    id: 'coolant',
    barcode: '6111234509997',
    name: 'Liquide de Refroidissement',
    catalogTitle: 'Liquide de Refroidissement',
    catalogMeta: 'Liquide de Refroidissement · Protection Radiateur',
    catalogBadge: "Prêt à l'emploi",
    subtitle: 'PROTECTION ANTI-SURCHAUFFE & ANTI-CORROSION',
    tagline: 'Formule prête à l’emploi pour radiateurs',
    category: 'refroidissement',
    types: ['Essence', 'Diesel'],
    viscosity: 'Prêt à l’emploi',
    badge: "PRÊT À L'EMPLOI",
    badgeColor: 'black',
    bullets: [
      'Protection durable contre la surchauffe moteur',
      'Action anti-corrosion et anti-tartre pour le radiateur',
      'Formule prête à l’emploi sans dilution',
      'Compatible véhicules essence et diesel',
    ],
    bulletsAr: [
      'حماية فعالة ضد ارتفاع حرارة المحرك',
      'مضاد للصدأ والترسبات في الرادياتير',
      'جاهز للاستعمال مباشرة دون تخفيف',
      'متوافق مع سيارات البنزين والديزل',
    ],
    performance: 'Anti-surchauffe · Anti-corrosion · Anti-tartre',
    viscosityGrades: 'Prêt à l’emploi',
    sizes: ['1L', '5L'],
    price: 0,
    priceRange: 'Prix sur demande',
    stock: 'Disponible',
    stockCount: 40,
    image: '/assets/motorxia/bottle-5w40.jpg',
    descriptionFr:
      'Liquide de refroidissement MOTORXIA OIL prêt à l’emploi offrant une protection optimale contre la surchauffe, la corrosion et l’entartrage du circuit moteur.',
    descriptionAr:
      'سائل تبريد MOTORXIA OIL جاهز للاستعمال لحماية مثالية ضد السخونة والصدأ.',
  },
];

const CATALOG_ORDER: Array<{
  id: string;
  title?: string;
  meta?: string;
  types: ProductType[];
}> = [
  { id: 'sae40', title: 'MOTORXIA OIL HD40 CH-4/SJ', meta: 'Synthétique · Lourds & Stationnaires', types: ['Diesel'] },
  { id: '5w40-prime', types: ['Essence', 'Diesel'] },
  { id: '10w50', types: ['Essence'] },
  { id: '5w30', title: 'MOTORXIA OIL 5W-30 API SP ACEA C2/C3', meta: 'Semi-Synthétique · Essence & Diesel (Pot catalytique)', types: ['Essence', 'Diesel'] },
  { id: '10w40', title: 'MOTORXIA OIL 10W-40 API SN/CF ACEA C3', meta: 'Synthétique · Essence & Diesel (Pot catalytique)', types: ['Essence', 'Diesel'] },
  { id: '15w40', title: 'MOTORXIA OIL 15W-40 CH-4/SJ', meta: 'Synthétique · Diesel Haute Performance', types: ['Diesel'] },
  { id: 'hd50', title: 'MOTORXIA OIL HD50 CH-4/SJ', meta: 'Semi-Synthétique · Diesel (Voitures & Camions)', types: ['Diesel'] },
  { id: '20w50', title: 'MOTORXIA OIL 20W-50 CH-4/SJ', meta: 'Minérale · Diesel Moderne & Ancien / Protection', types: ['Diesel', 'Essence'] },
  { id: 'atf', title: 'MOTORXIA ATF DEX-VI', meta: 'Synthétique / Semi-Synthétique · Transmissions Automatiques', types: ['Transmission'] },
  { id: 'graisse', title: 'MOTORXIA CALCIUM GREASE MP3', meta: 'Semi-Synthétique / Minérale · Savon de calcium · Multi-usage à température modérée', types: ['Graisse'] },
  { id: 'graisse-ep3', title: 'MOTORXIA CALCIUM GREASE EP3', meta: 'Synthétique · Additifs EP3 · Charge élevée & Anti-usure', types: ['Graisse'] },
  { id: 'graisse-ep2', title: 'MOTORXIA CALCIUM GREASE EP2', meta: 'Savon de calcium · Additifs EP2 · Multi-usage extrême pression', types: ['Graisse'] },
  { id: '10w40-200l', title: 'MOTORXIA OIL 10W-40 — Fût 200L', meta: 'Synthétique · Format Industriel 200L · Essence & Diesel (Flottes & Garages)', types: ['Essence', 'Diesel'] },
  { id: 'hydraulics-iso-vg', title: 'MOTORXIA HYDRAULICS ISO VG', meta: 'Fluide Hydraulique Industriel · Systèmes Hydrauliques & Équipements Mobiles', types: ['Transmission'] },
  { id: '80w90', types: ['Transmission'] },
  { id: 'coolant', types: ['Essence', 'Diesel'] },
];

export const CATALOG_PRODUCTS: ShopProduct[] = CATALOG_ORDER.map((entry) => {
  const base =
    SCREENSHOT_PRODUCTS.find((p) => p.id === entry.id) ??
    CATALOG_EXTRA_PRODUCTS.find((p) => p.id === entry.id)!;
  return {
    ...base,
    catalogTitle: entry.title ?? base.catalogTitle ?? base.name,
    catalogMeta: entry.meta ?? base.catalogMeta ?? base.tagline,
    types: entry.types,
  };
});

export const VISCOSITY_FILTERS = [
  'ALL',
  'SAE 40',
  'SAE 50',
  '5W-30',
  '5W-40',
  '10W-40',
  '10W-50',
  '15W-40',
  '20W-50',
  'ATF',
  'NLGI 2',
  'EP3',
  'EP2',
  'ISO VG',
  '80W-90',
] as const;

export const TYPE_FILTERS: Array<'ALL' | ProductType> = [
  'ALL',
  'Essence',
  'Diesel',
  'Transmission',
  'Graisse',
];

/**
 * Automatically selects the top-selling in-stock products for the Home page.
 * If a top seller is out of stock (Rupture or stockCount <= 0), it is skipped
 * and replaced automatically by the next highest-selling available product.
 */
export function getTopSellingProducts(
  products: ShopProduct[],
  limit = 4
): ShopProduct[] {
  return [...products]
    .filter((p) => p.stock === 'Disponible' && p.stockCount > 0)
    .sort((a, b) => (b.monthlySales ?? 0) - (a.monthlySales ?? 0))
    .slice(0, limit);
}
