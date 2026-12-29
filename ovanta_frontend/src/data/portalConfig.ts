const rawPortalBase = (import.meta.env.VITE_PORTAL_BASE_URL as string | undefined)
  ?.trim()
  .replace(/\/+$/, '');

// Set VITE_PORTAL_BASE_URL in Vercel (e.g. https://portal.ovntawellnesss.com) when DNS points the root domain to Vercel
const PORTAL_BASE = rawPortalBase || 'https://ovntawellnesss.com';

export const PORTAL_URLS = {
  base: PORTAL_BASE,
  login: `${PORTAL_BASE}/ovnta/user/login.asp`,
  register: `${PORTAL_BASE}/ovnta/user/register.asp`,
  panelLogin: `${PORTAL_BASE}/ovnta/mypanel/user/login.asp`,
  stockLogin: `${PORTAL_BASE}/ovnta/stockpanel/user/login.asp`,
  franchiseLogin: `${PORTAL_BASE}/ovnta/franchise/user/login.asp`,
} as const;
