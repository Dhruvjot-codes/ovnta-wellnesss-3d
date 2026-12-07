import React, { useEffect, useRef, useState } from 'react';
import {
  Heart,
  Menu,
  PackageCheck,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import type { Product } from '../types';
import { formatINR } from '../services/storeApi';

interface HeaderProps {
  products: Product[];
  cartCount: number;
  wishlistCount: number;
  ordersCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenProduct: (product: Product, startIn3D?: boolean) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenOrders: () => void;
}

const NAV_LINKS = [
  { href: '#collection', label: 'Collection' },
  { href: '#studio-3d', label: '3D Studio' },
  { href: '#botanicals', label: 'Botanicals' },
  { href: '#our-story', label: 'Our Story' },
  { href: '#faqs', label: 'FAQs' },
  { href: '#contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({
  products,
  cartCount,
  wishlistCount,
  ordersCount,
  searchQuery,
  onSearchChange,
  onOpenProduct,
  onOpenCart,
  onOpenWishlist,
  onOpenOrders,
}) => {
  const [searchFocused, setSearchFocused] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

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
    const el = document.getElementById('collection');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="announce-bar">
        <div className="container announce-inner">
          <span>
            Complimentary Pan-India delivery above <strong>₹499</strong> · Use{' '}
            <strong>OVNTA10</strong> for 10% off · COD &amp; UPI available
          </span>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={openDrawer}
          >
            <Menu size={22} aria-hidden="true" />
          </button>

          <a href="#top" className="brand-logo" aria-label="OVNTA Wellnesss home">
            <img
              src="/images/logo.png"
              alt="OVNTA Wellnesss"
              width={176}
              height={57}
              fetchPriority="high"
            />
          </a>

          <nav className="primary-nav" aria-label="Primary">
            <ul>
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <search className="header-search-wrap">
            <form className="header-search" onSubmit={handleSearchSubmit}>
              <label htmlFor="header-search-input" className="visually-hidden">
                Search Ayurvedic formulations
              </label>
              <Search size={17} className="search-icon" aria-hidden="true" />
              <input
                id="header-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                placeholder='Search "Aabha", "Liver", "Shilajit", "Hair"…'
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear"
                  aria-label="Clear search"
                  onClick={() => onSearchChange('')}
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
            </form>

            {searchFocused && suggestions.length > 0 && (
              <div className="search-dropdown" role="listbox" aria-label="Matching products">
                {suggestions.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="search-hit"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      onOpenProduct(p, false);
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
                    <span className="search-hit-price">{formatINR(p.price)}</span>
                  </button>
                ))}
              </div>
            )}
          </search>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={onOpenWishlist}
              aria-label={`Saved wishlist (${wishlistCount} items)`}
            >
              <Heart size={20} aria-hidden="true" />
              {wishlistCount > 0 && <span className="badge-count">{wishlistCount}</span>}
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={onOpenOrders}
              aria-label={`My orders (${ordersCount})`}
            >
              <PackageCheck size={20} aria-hidden="true" />
              {ordersCount > 0 && <span className="badge-count">{ordersCount}</span>}
            </button>

            <button
              type="button"
              className="cart-trigger"
              onClick={onOpenCart}
              aria-label={`Open shopping bag (${cartCount} items)`}
            >
              <ShoppingBag size={18} aria-hidden="true" />
              <span className="cart-label">Bag</span>
              <span className="cart-pill">{cartCount}</span>
            </button>
          </div>
        </div>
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
            <img src="/images/logo.png" alt="OVNTA Wellnesss" width={140} height={45} />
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
                placeholder="Search products…"
              />
            </form>
            <ul className="mobile-nav-list">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={closeDrawer}>
                    {item.label}
                  </a>
                </li>
              ))}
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
