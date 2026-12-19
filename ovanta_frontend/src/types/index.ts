export type ProductForm =
  | 'drops'
  | 'tablet'
  | 'capsule'
  | 'softgel'
  | 'syrup'
  | 'serum'
  | 'resin';

export interface Product {
  id: string;
  name: string;
  cat: string;
  price: number;
  mrp: number;
  size: string;
  form: ProductForm;
  color: string;
  image: string | null;
  best?: boolean;
  isNew?: boolean;
  combo?: number;
  comboColors?: string[];
  comboNames?: string[];
  labelLine?: string;
  strength?: string;
  type?: string;
  external?: boolean;
  formLabel?: string;
  tags: string[];
  kw: string;
  // Authentic Hindi details from OVNTA Wellnesss
  short: string;
  desc: string;
  ing: string;
  benefits: string[];
  how: string;
  tip?: string;
  caution?: string;
  tagline?: string;
  // Executive English presentation
  enShort: string;
  enDesc: string;
  enIng: string;
  enBenefits: string[];
  enHow: string;
  herbs: string[];
}

export interface Category {
  id: string;
  name: string;
  tagline: string;
  iconName: string;
}

export interface Coupon {
  code: string;
  type: 'percent' | 'flat';
  value: number;
  min: number;
  label: string;
}

export interface CartItem {
  id: string;
  qty: number;
}

export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'cod';

export interface OrderCustomer {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
}

export interface Order {
  id: string;
  createdAt: string;
  status: 'Confirmed' | 'Dispatched' | 'Processing';
  paymentMethod: PaymentMethod;
  customer: OrderCustomer;
  items: Array<{
    id: string;
    name: string;
    size: string;
    price: number;
    qty: number;
  }>;
  subtotal: number;
  discount: number;
  couponCode: string;
  shipping: number;
  codFee: number;
  total: number;
}

export interface Review {
  id: string;
  author: string;
  city: string;
  productName: string;
  rating: number;
  quote: string;
  verifiedLabel?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface HerbProfile {
  id: string;
  name: string;
  sanskrit: string;
  benefit: string;
  description: string;
  accent: string;
}

export interface BusinessQueryPayload {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  partnerType: string;
  message: string;
}

export interface BusinessQueryRecord extends BusinessQueryPayload {
  queryId: string;
  createdAt: string;
  status: string;
}

export interface PartnerSession {
  partnerId: string;
  fullName: string;
  email: string;
  city: string;
  tier: string;
  isDemo?: boolean;
}
