import { BRAND_CONFIG, CATEGORIES, PRODUCTS } from '../data/catalog';
import type {
  AchieverSlide,
  CartItem,
  Order,
  OrderCustomer,
  PaymentMethod,
  Product,
} from '../types';

const KEYS = {
  cart: 'ovnta_v2_cart',
  wish: 'ovnta_v2_wish',
  coupon: 'ovnta_v2_coupon',
  orders: 'ovnta_v2_orders',
  newsletter: 'ovnta_v2_newsletter',
  achievers: 'ovnta_v2_achievers',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in private mode
  }
}

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export interface CartTotals {
  lines: Array<{ product: Product; qty: number }>;
  subtotal: number;
  mrpTotal: number;
  productSavings: number;
  couponDiscount: number;
  afterCoupon: number;
  shipping: number;
  codFee: number;
  total: number;
  count: number;
  freeShippingRemaining: number;
}

export function calculateCartTotals(
  cart: CartItem[],
  paymentMethod: PaymentMethod,
  couponCode: string,
  catalog: Product[] = PRODUCTS
): CartTotals {
  const lines = cart
    .map((item) => {
      const product = catalog.find((p) => p.id === item.id);
      return product ? { product, qty: item.qty } : null;
    })
    .filter((line): line is { product: Product; qty: number } => line !== null);

  const subtotal = lines.reduce(
    (sum, l) => sum + (l.product.mrp || l.product.price) * l.qty,
    0
  );
  const mrpTotal = subtotal;
  const count = lines.reduce((sum, l) => sum + l.qty, 0);

  const normalized = couponCode.trim().toUpperCase();
  const coupon = normalized ? BRAND_CONFIG.coupons[normalized] : undefined;
  let couponDiscount = 0;
  if (coupon && subtotal >= coupon.min) {
    couponDiscount =
      coupon.type === 'percent'
        ? Math.round((subtotal * coupon.value) / 100)
        : Math.min(coupon.value, subtotal);
  }

  const afterCoupon = Math.max(0, subtotal - couponDiscount);
  const shipping =
    lines.length === 0
      ? 0
      : afterCoupon >= BRAND_CONFIG.freeShippingAbove
      ? 0
      : BRAND_CONFIG.shippingFee;
  const codFee = paymentMethod === 'cod' && lines.length > 0 ? BRAND_CONFIG.codFee : 0;

  return {
    lines,
    subtotal,
    mrpTotal,
    productSavings: Math.max(0, mrpTotal - subtotal),
    couponDiscount,
    afterCoupon,
    shipping,
    codFee,
    total: afterCoupon + shipping + codFee,
    count,
    freeShippingRemaining: Math.max(0, BRAND_CONFIG.freeShippingAbove - afterCoupon),
  };
}

export function validateCouponCode(
  code: string,
  subtotal: number
): { valid: boolean; message: string; normalized: string } {
  const normalized = code.trim().toUpperCase();
  if (!normalized) {
    return { valid: false, message: 'Enter a coupon code.', normalized: '' };
  }
  const coupon = BRAND_CONFIG.coupons[normalized];
  if (!coupon) {
    return {
      valid: false,
      message: 'Code not recognized. Try OVNTA10 or WELCOME50.',
      normalized,
    };
  }
  if (subtotal < coupon.min) {
    return {
      valid: false,
      message: `${normalized} requires a minimum subtotal of ${formatINR(coupon.min)}.`,
      normalized,
    };
  }
  return {
    valid: true,
    message: `${normalized} applied — ${coupon.label}.`,
    normalized,
  };
}

export const storeApi = {
  getProducts: () => PRODUCTS,
  getCategories: () => CATEGORIES,

  loadCart: (): CartItem[] => safeRead<CartItem[]>(KEYS.cart, []),
  saveCart: (cart: CartItem[]): void => safeWrite(KEYS.cart, cart),

  loadWishlist: (): string[] => safeRead<string[]>(KEYS.wish, []),
  saveWishlist: (ids: string[]): void => safeWrite(KEYS.wish, ids),

  loadCoupon: (): string => safeRead<string>(KEYS.coupon, ''),
  saveCoupon: (code: string): void => safeWrite(KEYS.coupon, code),

  loadOrders: (): Order[] => safeRead<Order[]>(KEYS.orders, []),

  loadAchievers: (): AchieverSlide[] => safeRead<AchieverSlide[]>(KEYS.achievers, []),

  checkPincodeAvailability: (pincode: string): {
    available: boolean;
    message: string;
    eta: string;
  } => {
    const clean = pincode.trim();
    if (!/^[1-9][0-9]{5}$/.test(clean)) {
      return {
        available: false,
        message: 'Please enter a valid 6-digit Indian pincode.',
        eta: '',
      };
    }
    const isPunjab = clean.startsWith('14');
    return {
      available: true,
      eta: isPunjab ? '1–2 working days (Express Punjab Dispatch)' : '3–5 working days',
      message: isPunjab
        ? `Express dispatch from Ludhiana to ${clean} · COD & UPI available`
        : `Standard Pan-India delivery to ${clean} · COD & UPI available`,
    };
  },

  placeOrder: async (params: {
    customer: OrderCustomer;
    cart: CartItem[];
    paymentMethod: PaymentMethod;
    couponCode: string;
    catalog?: Product[];
  }): Promise<Order> => {
    const totals = calculateCartTotals(
      params.cart,
      params.paymentMethod,
      params.couponCode,
      params.catalog || PRODUCTS
    );

    const payload: Order = {
      id: `OVN-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      status: 'Confirmed',
      paymentMethod: params.paymentMethod,
      customer: params.customer,
      items: totals.lines.map((l) => ({
        id: l.product.id,
        name: l.product.name,
        size: l.product.size,
        price: l.product.mrp || l.product.price,
        qty: l.qty,
      })),
      subtotal: totals.subtotal,
      discount: totals.couponDiscount,
      couponCode: params.couponCode,
      shipping: totals.shipping,
      codFee: totals.codFee,
      total: totals.total,
    };

    const existing = safeRead<Order[]>(KEYS.orders, []);
    safeWrite(KEYS.orders, [payload, ...existing]);
    return payload;
  },

  subscribeNewsletter: async (email: string): Promise<{ ok: boolean }> => {
    const list = safeRead<string[]>(KEYS.newsletter, []);
    if (!list.includes(email)) safeWrite(KEYS.newsletter, [...list, email]);
    return { ok: true };
  },

  submitContactInquiry: async (_payload: {
    name: string;
    email: string;
    phone: string;
    message: string;
  }): Promise<{ ok: boolean; ticketId: string }> => ({
    ok: true,
    ticketId: `CARE-${Math.floor(1000 + Math.random() * 9000)}`,
  }),
};
