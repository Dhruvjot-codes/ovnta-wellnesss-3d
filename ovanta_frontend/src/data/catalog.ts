import type {
  Category,
  Coupon,
  FaqItem,
  HerbProfile,
  Product,
  Review,
} from '../types';
import productsData from './products.json';

export const BRAND_CONFIG = {
  brand: 'OVNTA Wellnesss',
  tagline: 'Nature se Future tak',
  subTagline: 'Thoughtful care. Everyday wellness.',
  email: 'Support@ovntawellness.com',
  phone: '+91 91151-11553',
  phoneHref: 'tel:+919115111553',
  address: 'St. No. 34, Kot Mangal Singh, Ludhiana, Punjab, India.',
  freeShippingAbove: 499,
  shippingFee: 49,
  codFee: 29,
  coupons: {
    OVNTA10: {
      code: 'OVNTA10',
      type: 'percent',
      value: 10,
      min: 0,
      label: '10% off on your order',
    },
    WELCOME50: {
      code: 'WELCOME50',
      type: 'flat',
      value: 50,
      min: 399,
      label: '₹50 off on orders above ₹399',
    },
  } as Record<string, Coupon>,
};

export const PRODUCTS: Product[] = productsData as Product[];

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'All Formulations', tagline: '25 Ayurvedic essentials', iconName: 'Sparkles' },
  { id: 'Liver & Digestion', name: 'Liver & Digestion', tagline: 'Detox & gut harmony', iconName: 'Leaf' },
  { id: 'Heart Care', name: 'Heart Care', tagline: 'Cardio & lipid balance', iconName: 'HeartPulse' },
  { id: 'Joint & Bone Care', name: 'Joint & Bone Care', tagline: 'Mobility & calcium', iconName: 'Bone' },
  { id: "Men's Health", name: "Men's Health", tagline: 'Strength & stamina', iconName: 'Shield' },
  { id: 'Kidney & Urinary', name: 'Kidney & Urinary', tagline: 'Natural urinary care', iconName: 'Droplets' },
  { id: 'Weight Care', name: 'Weight Care', tagline: 'Metabolic wellness', iconName: 'Activity' },
  { id: 'Respiratory Care', name: 'Respiratory Care', tagline: 'Breathe clear & easy', iconName: 'Wind' },
  { id: 'Energy & Mind', name: 'Energy & Mind', tagline: 'Focus, sleep & vitality', iconName: 'Zap' },
  { id: 'Thyroid & Glands', name: 'Thyroid & Glands', tagline: 'Glandular balance', iconName: 'Flower2' },
  { id: 'Hair Care', name: 'Hair Care', tagline: 'Roots & scalp nourishment', iconName: 'Sparkle' },
  { id: 'Eye & Oral Care', name: 'Eye & Oral Care', tagline: 'Vision & gum hygiene', iconName: 'Eye' },
  { id: 'Combos', name: 'Combos', tagline: 'Curated value packs', iconName: 'Gift' },
];

export const HERB_PROFILES: HerbProfile[] = [
  {
    id: 'ashwagandha',
    name: 'Ashwagandha',
    sanskrit: 'Withania somnifera',
    benefit: 'Vitality & Stress Balance',
    description: 'Renowned Rasayana adaptogen supporting physical endurance, calm nerves, and restorative rest.',
    accent: '#8d6e63',
  },
  {
    id: 'giloy',
    name: 'Giloy',
    sanskrit: 'Tinospora cordifolia',
    benefit: 'Immunity & Joint Harmony',
    description: 'Known as Amrita in classical texts; supports natural immunity, bone resilience, and uric balance.',
    accent: '#2e7d32',
  },
  {
    id: 'tulsi',
    name: 'Tulsi',
    sanskrit: 'Ocimum tenuiflorum',
    benefit: 'Respiratory & Cellular Shield',
    description: 'Sacred adaptogenic botanical nurturing clear breathing, seasonal defense, and daily clarity.',
    accent: '#0A4D2A',
  },
  {
    id: 'amla',
    name: 'Amla',
    sanskrit: 'Phyllanthus emblica',
    benefit: 'Antioxidant Rejuvenation',
    description: 'Potent natural Vitamin C powerhouse enhancing iron absorption, heart tone, and hair radiance.',
    accent: '#558b2f',
  },
  {
    id: 'triphala',
    name: 'Triphala',
    sanskrit: 'Three-Fruit Classical Blend',
    benefit: 'Digestive & Liver Detox',
    description: 'Balanced union of Amalaki, Bibhitaki, and Haritaki for gentle cleansing and metabolic harmony.',
    accent: '#795548',
  },
  {
    id: 'shatavari',
    name: 'Shatavari',
    sanskrit: 'Asparagus racemosus',
    benefit: 'Glandular & Cooling Care',
    description: 'Nurturing botanical supporting glandular equilibrium, restful balance, and tissue nourishment.',
    accent: '#7b1fa2',
  },
  {
    id: 'arjun',
    name: 'Arjuna Bark',
    sanskrit: 'Terminalia arjuna',
    benefit: 'Cardiac Strength',
    description: 'Revered Ayurvedic heart tonic traditionally used to nourish cardiac muscles and healthy circulation.',
    accent: '#8e0f2b',
  },
  {
    id: 'shilajit',
    name: 'Shudh Shilajit',
    sanskrit: 'Mineral Pitch Resin',
    benefit: 'Mountain Stamina & Energy',
    description: 'High-altitude mineral resin rich in fulvic compounds for stamina, recovery, and endurance.',
    accent: '#4e342e',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-delivery',
    question: 'How long does Pan-India delivery take?',
    answer:
      'Orders are dispatched from our Ludhiana facility within 24 hours. Delivery typically takes 3–5 working days across India, with free shipping on orders above ₹499.',
  },
  {
    id: 'faq-cod',
    question: 'Is Cash on Delivery (COD) available?',
    answer:
      'Yes, Cash on Delivery is available across most Indian pincodes with a nominal handling fee of ₹29. UPI, cards, and net banking have zero extra fees.',
  },
  {
    id: 'faq-payments',
    question: 'Which payment methods do you accept?',
    answer:
      'We accept UPI (GPay, PhonePe, Paytm), Debit & Credit Cards, Net Banking, and Cash on Delivery. This frontend demo is ready for instant Razorpay live key connection.',
  },
  {
    id: 'faq-returns',
    question: 'What is your return & replacement policy?',
    answer:
      'If you receive a damaged, leaked, or incorrect item, reach out within 7 days of delivery with your order ID and we will arrange a prompt replacement or refund.',
  },
  {
    id: 'faq-safety',
    question: 'Can these products be taken alongside other medications?',
    answer:
      'Always read the bottle label carefully and consult your physician or qualified Ayurvedic practitioner before combining herbal supplements with ongoing prescription medication.',
  },
  {
    id: 'faq-care',
    question: 'How do I contact OVNTA Wellnesss customer care?',
    answer:
      'Write to Support@ovntawellness.com or call our Ludhiana care desk directly at +91 91151-11553.',
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Harpreet S.',
    city: 'Ludhiana',
    productName: 'Aabha Drops',
    rating: 5,
    quote: 'Bottle packaging was spotless and arrived on time. The 30 ml dropper pack is super easy to carry while travelling.',
    verifiedLabel: 'Sample review',
  },
  {
    id: 'rev-2',
    author: 'Meera K.',
    city: 'Chandigarh',
    productName: 'Alkaline Drops',
    rating: 5,
    quote: 'Smooth ordering flow and clear dosage instructions right on the label. Works well in warm morning water.',
    verifiedLabel: 'Sample review',
  },
  {
    id: 'rev-3',
    author: 'Rajesh V.',
    city: 'New Delhi',
    productName: 'Heart Preuro Drops',
    rating: 5,
    quote: 'Ingredient transparency is excellent—Arjun and Triphala proportions are clearly listed. Delivered in 4 days.',
    verifiedLabel: 'Sample review',
  },
  {
    id: 'rev-4',
    author: 'Gurpreet B.',
    city: 'Amritsar',
    productName: 'Family Care Pack',
    rating: 5,
    quote: 'The 4-bottle family bundle covers our daily routine in one clean box with free shipping. Very presentable pack for parents.',
    verifiedLabel: 'Sample review',
  },
  {
    id: 'rev-5',
    author: 'Ananya M.',
    city: 'Bengaluru',
    productName: 'Memovino Drops',
    rating: 5,
    quote: 'Love the Brahmi & Shankhpushpi combination for evening focus and winding down after screen-heavy workdays.',
    verifiedLabel: 'Sample review',
  },
  {
    id: 'rev-6',
    author: 'Vikram D.',
    city: 'Jaipur',
    productName: 'Shudh Shilajit Resin',
    rating: 5,
    quote: 'Rich authentic resin texture that dissolves cleanly in warm milk. Great energy support without jitters.',
    verifiedLabel: 'Sample review',
  },
];
