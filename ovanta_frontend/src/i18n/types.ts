export type SupportedLang = 'en' | 'hi' | 'pa';

export const LANG_OPTIONS: ReadonlyArray<{
  code: SupportedLang;
  short: string;
  nativeLabel: string;
  englishLabel: string;
}> = [
  { code: 'en', short: 'EN', nativeLabel: 'English', englishLabel: 'English' },
  { code: 'hi', short: 'हिं', nativeLabel: 'हिन्दी', englishLabel: 'Hindi' },
  { code: 'pa', short: 'ਪੰ', nativeLabel: 'ਪੰਜਾਬੀ', englishLabel: 'Punjabi' },
];

export interface TranslationPack {
  nav: {
    skip: string;
    home: string;
    about: string;
    founders: string;
    products: string;
    guide: string;
    achievers: string;
    contact: string;
    shopNow: string;
    login: string;
    register: string;
    searchPlaceholder: string;
    searchLabel: string;
    wishlistLabel: string;
    ordersLabel: string;
    menuLabel: string;
    langLabel: string;
  };
  hero: {
    line1: string;
    gold1: string;
    gold2: string;
    endWord: string;
    desc: string;
    exploreBtn: string;
    learnMoreBtn: string;
    medallions: Array<{ id: string; lines: string[] }>;
    pills: string[];
  };
  whyAyurveda: {
    ribbon: string;
    subheadline: string;
    description: string;
    pillars: string[];
    journeyHeading: string;
    journeySteps: Array<{ id: string; line1: string; line2: string }>;
    allBtnLine1: string;
    allBtnLine2: string;
    ranges: Record<'health' | 'skin' | 'personal' | 'home', string>;
  };
  collection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sortBy: string;
    sortOptions: Record<'featured' | 'best' | 'new' | 'low' | 'high' | 'az', string>;
    categories: Record<string, { label: string; sub: string }>;
    combosEyebrow: string;
    combosTitle: string;
    emptyTitle: string;
    emptyDesc: string;
    showAllPrefix: string;
    botanicalFilter: string;
    searchFilter: string;
  };
  product: {
    viewBtn: string;
    addBtn: string;
    bestBadge: string;
    newBadge: string;
    mrp: string;
    keyHerbs: string;
    inclTaxes: string;
    addToBag: string;
    buyNow: string;
    inBag: string;
    benefitsTitle: string;
    howToUseTitle: string;
    checkDelivery: string;
    pincodePlaceholder: string;
    checkBtn: string;
    addedSuffix: string;
  };
  wellnessGuide: {
    title: string;
    sub1: string;
    sub2: string;
    pillars: Array<{ title: string; sub: string }>;
    topicsTitle: string;
    topicsSub: string;
    topics: Record<string, { title: string; sub: string }>;
    featuredTitle: string;
    featuredSub: string;
    viewAllBtn: string;
    readTimeSuffix: string;
    articles: Array<{
      id: string;
      title: string;
      tag: string;
      readTime: string;
      summary: string;
      points: string[];
      recLabel: string;
    }>;
  };
  aboutUs: {
    title: string;
    kicker1: string;
    kicker2: string;
    kicker3: string;
    brandName: string;
    tagline: string;
    meaningPill: string;
    meanings: Array<{ letter: string; title: string; sub: string; desc: string }>;
    sinceLabel: string;
    journeyTitle: string;
    journeySub: string;
    journeyDesc: string;
    visionTitle: string;
    visionSub: string;
    visionDesc: string;
    visionSignoff: string;
    missionTitle: string;
    missionSub: string;
    missionPoints: string[];
  };
  founders: {
    title: string;
    sub: string;
    quoteLead: string;
    purposePill: string;
    purposePoints: string[];
    closingBelief: string;
    visionTag: string;
    visionLine: string;
  };
  achievers: {
    badge: string;
    headingPre: string;
    headingHighlight: string;
    sub: string;
    emptyTitle: string;
    emptyDesc: string;
    starDefault: string;
  };
  reviews: {
    eyebrow: string;
    title: string;
    sub: string;
  };
  faqContact: {
    faqEyebrow: string;
    faqTitle: string;
    faqDesc: string;
    newsTitle: string;
    newsDesc: string;
    newsPlaceholder: string;
    subscribeBtn: string;
    contactEyebrow: string;
    contactTitle: string;
    contactDesc: string;
    customerCare: string;
    emailSupport: string;
    hq: string;
    sendMessage: string;
    fullName: string;
    phone: string;
    email: string;
    howHelp: string;
    sendInquiry: string;
    sending: string;
    footerTagline: string;
    exploreCol: string;
    careCol: string;
    officeCol: string;
    rights: string;
    disclaimer: string;
  };
}
