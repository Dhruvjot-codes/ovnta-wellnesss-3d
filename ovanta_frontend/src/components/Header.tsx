import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Globe,
  Heart,
  LogIn,
  Menu,
  Package,
  Search,
  ShoppingCart,
  UserPlus,
  X,
} from 'lucide-react';
import type { Category, Product } from '../types';
import { PORTAL_URLS } from '../data/portalConfig';
import { formatINR } from '../services/storeApi';
import { LANG_OPTIONS, useTranslation } from '../i18n/LanguageContext';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  products: Product[];
  categories: Category[];
  cartCount: number;
  wishlistCount: number;
  ordersCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectCategory: (catId: string) => void;
  onOpenProduct: (product: Product) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenOrders: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  products,
  categories,
  cartCount,
  wishlistCount,
  ordersCount,
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onOpenProduct,
  onOpenCart,
  onOpenWishlist,
  onOpenOrders,
}) => {
  const [activeNav, setActiveNav] = useState<string>('home');
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const { lang, setLang, t } = useTranslation();
  const drawerRef = useRef<HTMLDialogElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dropdownWrapRef = useRef<HTMLLIElement>(null);

  const suggestions = searchQuery.trim()
    ? products
        .filter((p) => {
          const hay = `${p.name} ${p.cat} ${p.enShort} ${p.kw} ${p.tags.join(' ')}`.toLowerCase();
          return searchQuery
            .toLowerCase()
            .trim()
            .split(/\s+/)
            .every((w) => hay.includes(w));
        })
        .slice(0, 6)
    : [];

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (
        dropdownWrapRef.current &&
        !dropdownWrapRef.current.contains(e.target as Node)
      ) {
        setProductsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const openDrawer = () => {
    const dlg = drawerRef.current;
    if (!dlg || dlg.open) return;
    dlg.showModal();
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    const dlg = drawerRef.current;
    if (dlg?.open) dlg.close();
    setDrawerOpen(false);
  };

  useEffect(() => {
    const dlg = drawerRef.current;
    if (!dlg) return;
    const onClose = () => setDrawerOpen(false);
    dlg.addEventListener('close', onClose);
    return () => dlg.removeEventListener('close', onClose);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };

  const jumpToCategory = (catId: string) => {
    setProductsMenuOpen(false);
    setActiveNav('products');
    onSelectCategory(catId);
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.nav.skip}
      </a>

      <header className="site-header site-header--scalloped">
        <div className="container header-inner header-inner--ref">
          <div className="header-brand-zone">
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label={t.nav.menuLabel}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={openDrawer}
            >
              <Menu size={22} aria-hidden="true" />
            </button>

            <a
              href="#top"
              className="brand-logo brand-logo--scallop"
              aria-label="OVNTA Wellnesss home"
              onClick={() => setActiveNav('home')}
            >
              <ResilientImage
                src="/images/logo-header.webp"
                alt="OVNTA™ Wellnesss — Nature se Future tak"
                width={274}
                height={84}
                fetchPriority="high"
              />
            </a>
          </div>

          <nav className="primary-nav primary-nav--ref" aria-label="Primary">
            <ul>
              <li>
                <a
                  href="#top"
                  className={activeNav === 'home' ? 'is-active' : ''}
                  onClick={() => setActiveNav('home')}
                >
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a
                  href="#our-story"
                  className={activeNav === 'about' ? 'is-active' : ''}
                  onClick={() => setActiveNav('about')}
                >
                  {t.nav.about}
                </a>
              </li>
              <li ref={dropdownWrapRef} className="nav-dropdown-item">
                <button
                  type="button"
                  className={`nav-dropdown-trigger ${activeNav === 'products' ? 'is-active' : ''}`}
                  aria-expanded={productsMenuOpen}
                  onClick={() => setProductsMenuOpen((v) => !v)}
                >
                  <span>{t.nav.products}</span>
                  <ChevronDown size={15} aria-hidden="true" />
                </button>
                {productsMenuOpen && (
                  <div className="nav-mega-menu" role="menu">
                    {categories.slice(0, 8).map((cat) => {
                      const loc = t.collection.categories[cat.id];
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          role="menuitem"
                          className="nav-mega-item"
                          onClick={() => jumpToCategory(cat.id)}
                        >
                          <strong>{loc ? loc.label : cat.name}</strong>
                          <small>{loc ? loc.sub : cat.tagline}</small>
                        </button>
                      );
                    })}
                  </div>
                )}
              </li>
              <li>
                <a
                  href="#botanicals"
                  className={activeNav === 'guide' ? 'is-active' : ''}
                  onClick={() => setActiveNav('guide')}
                >
                  {t.nav.guide}
                </a>
              </li>
              <li>
                <a
                  href="#achievers"
                  className={activeNav === 'achievers' ? 'is-active' : ''}
                  onClick={() => setActiveNav('achievers')}
                >
                  {t.nav.achievers}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className={activeNav === 'contact' ? 'is-active' : ''}
                  onClick={() => setActiveNav('contact')}
                >
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </nav>

          <div className="header-actions header-actions--ref">
            <div className="lang-switcher" role="group" aria-label={t.nav.langLabel}>
              <Globe size={13} className="lang-globe-ic" aria-hidden="true" />
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  className={`lang-pill-btn ${lang === opt.code ? 'is-active' : ''}`}
                  aria-pressed={lang === opt.code}
                  title={`${opt.englishLabel} (${opt.nativeLabel})`}
                  onClick={() => setLang(opt.code)}
                >
                  {opt.short}
                </button>
              ))}
            </div>
            <search className={`header-search-wrap ${searchExpanded ? 'is-expanded' : ''}`}>
              {searchExpanded ? (
                <form className="header-search" onSubmit={handleSearchSubmit}>
                  <label htmlFor="header-search-input" className="visually-hidden">
                    Search Ayurvedic formulations
                  </label>
                  <Search size={16} className="search-icon" aria-hidden="true" />
                  <input
                    id="header-search-input"
                    type="search"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() =>
                      setTimeout(() => {
                        setSearchFocused(false);
                        if (!searchQuery.trim()) setSearchExpanded(false);
                      }, 180)
                    }
                    placeholder='Search "Aabha", "Liver", "Shilajit"…'
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                  />
                  <button
                    type="button"
                    className="search-clear"
                    aria-label="Close search"
                    onClick={() => {
                      onSearchChange('');
                      setSearchExpanded(false);
                    }}
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Search formulations"
                  onClick={() => setSearchExpanded(true)}
                >
                  <Search size={20} aria-hidden="true" />
                </button>
              )}

              {searchFocused && suggestions.length > 0 && (
                <div className="search-dropdown" role="listbox" aria-label="Matching products">
                  {suggestions.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className="search-hit"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        onOpenProduct(p);
                        setSearchFocused(false);
                      }}
                    >
                      <span
                        className="search-dot"
                        style={{ backgroundColor: p.color }}
                        aria-hidden="true"
                      />
                      <span className="search-hit-info">
                        <strong>{p.name}</strong>
                        <small>
                          {p.cat} · {p.size}
                        </small>
                      </span>
                      <span className="search-hit-price">{formatINR(p.mrp || p.price)}</span>
                    </button>
                  ))}
                </div>
              )}
            </search>

            <button
              type="button"
              className="icon-btn hide-sm"
              onClick={onOpenWishlist}
              aria-label={`Saved wishlist (${wishlistCount} items)`}
            >
              <Heart size={19} aria-hidden="true" />
              {wishlistCount > 0 && <span className="badge-count">{wishlistCount}</span>}
            </button>

            <button
              type="button"
              className="icon-btn hide-xs"
              onClick={onOpenOrders}
              aria-label={`My orders (${ordersCount})`}
              title={t.nav.ordersLabel}
            >
              <Package size={19} aria-hidden="true" />
              {ordersCount > 0 && <span className="badge-count">{ordersCount}</span>}
            </button>

            <div className="portal-auth-group">
              <a
                href={PORTAL_URLS.login}
                className="portal-auth-link"
              >
                <LogIn size={14} aria-hidden="true" />
                <span>{t.nav.login}</span>
              </a>
              <a
                href={PORTAL_URLS.register}
                className="portal-auth-link portal-auth-link--register"
              >
                <UserPlus size={14} aria-hidden="true" />
                <span>{t.nav.register}</span>
              </a>
            </div>

            <button
              type="button"
              className="shop-now-pill"
              onClick={onOpenCart}
              aria-label={`${t.nav.shopNow} (${cartCount})`}
            >
              <ShoppingCart size={17} aria-hidden="true" />
              <span>{t.nav.shopNow}</span>
              {cartCount > 0 && <span className="cart-pill">{cartCount}</span>}
            </button>
          </div>
        </div>

        {/* Scalloped white curve beneath left logo + animated Gold outline */}
        <svg
          className="header-scallop-svg"
          viewBox="0 0 1440 44"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="navGoldLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#b58d3d" />
              <stop offset="50%" stopColor="#e8cc84" />
              <stop offset="100%" stopColor="#c6a052" />
            </linearGradient>
            <linearGradient id="navGoldShimmer" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#c6a052" stopOpacity="0" />
              <stop offset="50%" stopColor="#fff4cf" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#c6a052" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L1440,0 L1440,2 L470,2 C416,2 390,41 275,42 C152,43 52,36 0,18 Z"
            fill="#ffffff"
          />
          <path
            d="M0,18 C52,36 152,43 275,42 C390,41 416,2 470,2 L1440,2"
            fill="none"
            stroke="url(#navGoldLine)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            className="nav-gold-shimmer"
            d="M0,18 C52,36 152,43 275,42 C390,41 416,2 470,2 L1440,2"
            fill="none"
            stroke="url(#navGoldShimmer)"
            strokeWidth="3.2"
            strokeLinecap="round"
            pathLength="1000"
          />
        </svg>
      </header>

      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        className="nav-drawer"
        aria-label="Mobile navigation"
        onClick={(e) => {
          if (e.target === drawerRef.current) closeDrawer();
        }}
      >
        <div className="nav-drawer-sheet">
          <div className="nav-drawer-top">
            <ResilientImage src="/images/logo-header.webp" alt="OVNTA Wellnesss" width={200} height={70} />
            <button
              type="button"
              className="icon-btn"
              onClick={closeDrawer}
              aria-label="Close navigation menu"
              autoFocus
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile menu">
            <form
              className="mobile-search-form"
              onSubmit={(e) => {
                e.preventDefault();
                closeDrawer();
                document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <label htmlFor="mobile-search-input" className="visually-hidden">
                Search products
              </label>
              <input
                id="mobile-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.nav.searchPlaceholder}
              />
            </form>
            <div className="mobile-lang-row" role="group" aria-label={t.nav.langLabel}>
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  className={`mobile-lang-btn ${lang === opt.code ? 'is-active' : ''}`}
                  aria-pressed={lang === opt.code}
                  onClick={() => setLang(opt.code)}
                >
                  {opt.nativeLabel}
                </button>
              ))}
            </div>
            <div className="mobile-auth-row">
              <a
                href={PORTAL_URLS.login}
                className="mobile-auth-btn"
                onClick={closeDrawer}
              >
                <LogIn size={15} aria-hidden="true" />
                <span>{t.nav.login}</span>
              </a>
              <a
                href={PORTAL_URLS.register}
                className="mobile-auth-btn mobile-auth-btn--register"
                onClick={closeDrawer}
              >
                <UserPlus size={15} aria-hidden="true" />
                <span>{t.nav.register}</span>
              </a>
            </div>
            <div className="mobile-quick-row">
              <button
                type="button"
                className="mobile-quick-btn"
                onClick={() => {
                  closeDrawer();
                  onOpenWishlist();
                }}
              >
                <Heart size={14} aria-hidden="true" />
                <span>{t.nav.wishlistLabel} ({wishlistCount})</span>
              </button>
              <button
                type="button"
                className="mobile-quick-btn"
                onClick={() => {
                  closeDrawer();
                  onOpenOrders();
                }}
              >
                <Package size={14} aria-hidden="true" />
                <span>{t.nav.ordersLabel} ({ordersCount})</span>
              </button>
            </div>
            <ul className="mobile-nav-list">
              <li><a href="#top" onClick={closeDrawer}>{t.nav.home}</a></li>
              <li><a href="#our-story" onClick={closeDrawer}>{t.nav.about}</a></li>
              <li><a href="#founders" onClick={closeDrawer}>{t.nav.founders}</a></li>
              <li><a href="#collection" onClick={closeDrawer}>{t.nav.products}</a></li>
              <li><a href="#botanicals" onClick={closeDrawer}>{t.nav.guide}</a></li>
              <li><a href="#achievers" onClick={closeDrawer}>{t.nav.achievers}</a></li>
              <li><a href="#contact" onClick={closeDrawer}>{t.nav.contact}</a></li>
            </ul>
          </nav>

          <div className="nav-drawer-footer">
            <p>Nature se Future tak</p>
            <a href="tel:+919115111553">+91 91151-11553</a>
          </div>
        </div>
      </dialog>
    </>
  );
};
