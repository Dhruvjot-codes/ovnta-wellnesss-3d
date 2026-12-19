import { BRAND_CONFIG, CATEGORIES, PRODUCTS } from '../data/catalog';
import type {
  BusinessQueryPayload,
  BusinessQueryRecord,
  CartItem,
  Order,
  OrderCustomer,
  PartnerSession,
  PaymentMethod,
  Product,
} from '../types';

const KEYS = {
  cart: 'ovnta_v2_cart',
  wish: 'ovnta_v2_wish',
  coupon: 'ovnta_v2_coupon',
  orders: 'ovnta_v2_orders',
  newsletter: 'ovnta_v2_newsletter',
  businessQueries: 'ovnta_v2_business_queries',
  partnerSession: 'ovnta_v2_partner_session',
};

const API_BASE = (import.meta.env.VITE_API_BASE as string | undefined) || '/api';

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

async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function discountPercent(product: Product): number {
  if (!product.mrp || product.mrp <= 0) return 0;
  return Math.max(0, Math.round((1 - product.price / product.mrp) * 100));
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

  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const mrpTotal = lines.reduce((sum, l) => sum + l.product.mrp * l.qty, 0);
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

  // Uses local backend if running, otherwise uses static products.json seamlessly
  async fetchLiveProducts(): Promise<{ products: Product[]; fromBackend: boolean }> {
    try {
      const data = await apiFetch<{ products: Product[] }>('/products');
      if (Array.isArray(data.products) && data.products.length > 0) {
        return { products: data.products, fromBackend: true };
      }
      return { products: PRODUCTS, fromBackend: false };
    } catch {
      return { products: PRODUCTS, fromBackend: false };
    }
  },

  loadCart: (): CartItem[] => safeRead<CartItem[]>(KEYS.cart, []),
  saveCart: (cart: CartItem[]): void => safeWrite(KEYS.cart, cart),

  loadWishlist: (): string[] => safeRead<string[]>(KEYS.wish, []),
  saveWishlist: (ids: string[]): void => safeWrite(KEYS.wish, ids),

  loadCoupon: (): string => safeRead<string>(KEYS.coupon, ''),
  saveCoupon: (code: string): void => safeWrite(KEYS.coupon, code),

  loadOrders: (): Order[] => safeRead<Order[]>(KEYS.orders, []),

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
        price: l.product.price,
        qty: l.qty,
      })),
      subtotal: totals.subtotal,
      discount: totals.couponDiscount,
      couponCode: params.couponCode,
      shipping: totals.shipping,
      codFee: totals.codFee,
      total: totals.total,
    };

    try {
      const res = await apiFetch<{ order: Order }>('/orders', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      const existing = safeRead<Order[]>(KEYS.orders, []);
      safeWrite(KEYS.orders, [res.order, ...existing]);
      return res.order;
    } catch {
      const existing = safeRead<Order[]>(KEYS.orders, []);
      safeWrite(KEYS.orders, [payload, ...existing]);
      return payload;
    }
  },

  subscribeNewsletter: async (email: string): Promise<{ ok: boolean }> => {
    try {
      return await apiFetch<{ ok: boolean }>('/newsletter', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
    } catch {
      const list = safeRead<string[]>(KEYS.newsletter, []);
      if (!list.includes(email)) safeWrite(KEYS.newsletter, [...list, email]);
      return { ok: true };
    }
  },

  submitContactInquiry: async (payload: {
    name: string;
    email: string;
    phone: string;
    message: string;
  }): Promise<{ ok: boolean; ticketId: string }> => {
    try {
      return await apiFetch<{ ok: boolean; ticketId: string }>('/contact', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch {
      return {
        ok: true,
        ticketId: `CARE-${Math.floor(1000 + Math.random() * 9000)}`,
      };
    }
  },

  loadBusinessQueries: (): BusinessQueryRecord[] =>
    safeRead<BusinessQueryRecord[]>(KEYS.businessQueries, []),

  submitBusinessQuery: async (
    payload: BusinessQueryPayload
  ): Promise<BusinessQueryRecord> => {
    const fallback: BusinessQueryRecord = {
      ...payload,
      queryId: `OVN-BIZ-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: 'Pending Team Outreach',
    };
    try {
      const res = await apiFetch<{ ok: boolean; query: BusinessQueryRecord }>(
        '/business/query',
        {
          method: 'POST',
          body: JSON.stringify(payload),
        }
      );
      const existing = safeRead<BusinessQueryRecord[]>(KEYS.businessQueries, []);
      safeWrite(KEYS.businessQueries, [res.query, ...existing]);
      return res.query;
    } catch {
      const existing = safeRead<BusinessQueryRecord[]>(KEYS.businessQueries, []);
      safeWrite(KEYS.businessQueries, [fallback, ...existing]);
      return fallback;
    }
  },

  loadPartnerSession: (): PartnerSession | null =>
    safeRead<PartnerSession | null>(KEYS.partnerSession, null),

  savePartnerSession: (session: PartnerSession): void =>
    safeWrite(KEYS.partnerSession, session),

  clearPartnerSession: (): void => {
    try {
      localStorage.removeItem(KEYS.partnerSession);
    } catch {
      // Ignore storage removal failures
    }
  },
};
