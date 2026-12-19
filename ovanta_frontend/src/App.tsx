import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CATEGORIES,
  PRODUCTS as INITIAL_PRODUCTS,
} from './data/catalog';
import { calculateCartTotals, storeApi } from './services/storeApi';
import type { CartItem, Order, Product } from './types';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { WhyAyurvedaSection } from './components/WhyAyurvedaSection';
import { CollectionSection, type SortOption } from './components/CollectionSection';
import { WellnessGuideSection } from './components/WellnessGuideSection';
import {
  FaqAndContactSection,
  OffersAndStory,
  ReviewsSection,
} from './components/StoryReviewsFaqContact';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WishlistOrdersModal } from './components/WishlistOrdersModal';
import {
  BusinessPortalModal,
  type BusinessModalTab,
} from './components/BusinessPortalModal';
import { RewardsModal } from './components/RewardsModal';

export const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);

  const [cart, setCart] = useState<CartItem[]>(() => storeApi.loadCart());
  const [wishlist, setWishlist] = useState<string[]>(() => storeApi.loadWishlist());
  const [couponCode, setCouponCode] = useState<string>(() => storeApi.loadCoupon());
  const [orders, setOrders] = useState<Order[]>(() => storeApi.loadOrders());

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedHerb, setSelectedHerb] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [auxModal, setAuxModal] = useState<'wishlist' | 'orders' | null>(null);
  const [businessOpen, setBusinessOpen] = useState(false);
  const [businessTab, setBusinessTab] = useState<BusinessModalTab>('dashboard');
  const [rewardsOpen, setRewardsOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string>('');

  const openBusiness = useCallback((tab: BusinessModalTab = 'dashboard') => {
    setBusinessTab(tab);
    setBusinessOpen(true);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    let mounted = true;
    storeApi.fetchLiveProducts().then(({ products: live, fromBackend }) => {
      if (mounted && fromBackend) {
        setProducts(live);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(''), 2600);
    return () => window.clearTimeout(t);
  }, [toastMsg]);

  useEffect(() => {
    storeApi.saveCart(cart);
  }, [cart]);

  useEffect(() => {
    storeApi.saveWishlist(wishlist);
  }, [wishlist]);

  useEffect(() => {
    storeApi.saveCoupon(couponCode);
  }, [couponCode]);

  const getQty = useCallback(
    (id: string) => cart.find((item) => item.id === id)?.qty ?? 0,
    [cart]
  );

  const setQty = useCallback((id: string, nextQty: number) => {
    const clamped = Math.max(0, Math.min(20, nextQty));
    setCart((prev) => {
      const rest = prev.filter((item) => item.id !== id);
      return clamped > 0 ? [...rest, { id, qty: clamped }] : rest;
    });
  }, []);

  const addToCart = useCallback(
    (id: string, addCount = 1) => {
      const prod = products.find((p) => p.id === id);
      setCart((prev) => {
        const existing = prev.find((item) => item.id === id);
        const nextQty = Math.min(20, (existing?.qty ?? 0) + addCount);
        const rest = prev.filter((item) => item.id !== id);
        return [...rest, { id, qty: nextQty }];
      });
      if (prod) showToast(`${prod.name} added to bag`);
    },
    [products, showToast]
  );

  const toggleWishlist = useCallback(
    (id: string) => {
      const prod = products.find((p) => p.id === id);
      setWishlist((prev) => {
        const exists = prev.includes(id);
        if (prod) {
          showToast(
            exists
              ? `Removed ${prod.name} from wishlist`
              : `Saved ${prod.name} to wishlist`
          );
        }
        return exists ? prev.filter((x) => x !== id) : [...prev, id];
      });
    },
    [products, showToast]
  );

  const handleBuyNow = useCallback(
    (id: string, qty: number) => {
      addToCart(id, qty);
      setCheckoutOpen(true);
    },
    [addToCart]
  );

  const handleOrderSuccess = useCallback(
    (order: Order) => {
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      setCouponCode('');
      showToast(`Order ${order.id} confirmed!`);
    },
    [showToast]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selectedCategory !== 'all' && p.cat !== selectedCategory) return false;
      if (selectedHerb && !p.herbs.includes(selectedHerb)) return false;
      if (q) {
        const hay = `${p.name} ${p.cat} ${p.enShort} ${p.enIng} ${p.kw} ${p.tags.join(' ')}`.toLowerCase();
        if (!q.split(/\s+/).every((word) => hay.includes(word))) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'low') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'high') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'az') sorted.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === 'new') sorted.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    else if (sortBy === 'best') sorted.sort((a, b) => (b.best ? 1 : 0) - (a.best ? 1 : 0));
    return sorted;
  }, [products, selectedCategory, selectedHerb, searchQuery, sortBy]);

  const cartTotals = useMemo(
    () => calculateCartTotals(cart, 'upi', couponCode, products),
    [cart, couponCode, products]
  );

  return (
    <div className="app-shell">
      <Header
        products={products}
        categories={CATEGORIES}
        cartCount={cartTotals.count}
        wishlistCount={wishlist.length}
        ordersCount={orders.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectCategory={setSelectedCategory}
        onOpenProduct={(product) => setModalProduct(product)}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setAuxModal('wishlist')}
        onOpenOrders={() => setAuxModal('orders')}
        onOpenBusiness={(tab) => openBusiness(tab)}
        onOpenRewards={() => setRewardsOpen(true)}
      />

      <main id="main-content">
        <HeroSection
          products={products}
          onOpenProduct={(product) => setModalProduct(product)}
          onAddToCart={(id) => addToCart(id, 1)}
        />

        <WhyAyurvedaSection
          onSelectCategory={(catId) => setSelectedCategory(catId)}
        />

        <CollectionSection
          products={filteredProducts}
          allProducts={products}
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          selectedHerb={selectedHerb}
          searchQuery={searchQuery}
          sortBy={sortBy}
          wishlist={wishlist}
          getQty={getQty}
          onSelectCategory={setSelectedCategory}
          onClearHerb={() => setSelectedHerb(null)}
          onClearSearch={() => setSearchQuery('')}
          onSortChange={setSortBy}
          onOpenProduct={(product) => setModalProduct(product)}
          onToggleWishlist={toggleWishlist}
          onSetQty={(id, nextQty) => {
            const prev = getQty(id);
            setQty(id, nextQty);
            if (prev === 0 && nextQty > 0) {
              const p = products.find((x) => x.id === id);
              if (p) showToast(`${p.name} added to bag`);
            }
          }}
        />

        <WellnessGuideSection
          onSelectCategory={(catId) => setSelectedCategory(catId)}
        />

        <OffersAndStory
          onToast={showToast}
          onOpenBusiness={(tab) => openBusiness(tab)}
        />
        <ReviewsSection />
        <FaqAndContactSection onToast={showToast} />
      </main>

      <ProductModal
        product={modalProduct}
        isWishlisted={
          modalProduct ? wishlist.includes(modalProduct.id) : false
        }
        onClose={() => setModalProduct(null)}
        onAddToCart={addToCart}
        onBuyNow={handleBuyNow}
        onToggleWishlist={toggleWishlist}
      />

      <CartDrawer
        open={cartOpen}
        cart={cart}
        products={products}
        couponCode={couponCode}
        onClose={() => setCartOpen(false)}
        onSetQty={setQty}
        onApplyCoupon={(code) => {
          setCouponCode(code);
          showToast(`Coupon ${code} applied`);
        }}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        open={checkoutOpen}
        cart={cart}
        products={products}
        couponCode={couponCode}
        onClose={() => setCheckoutOpen(false)}
        onOrderSuccess={handleOrderSuccess}
      />

      <WishlistOrdersModal
        mode={auxModal}
        products={products}
        wishlist={wishlist}
        orders={orders}
        onClose={() => setAuxModal(null)}
        onAddToCart={(id) => addToCart(id, 1)}
        onToggleWishlist={toggleWishlist}
        onOpenProduct={(p) => setModalProduct(p)}
      />

      <BusinessPortalModal
        open={businessOpen}
        initialTab={businessTab}
        onClose={() => setBusinessOpen(false)}
        onToast={showToast}
      />

      <RewardsModal
        open={rewardsOpen}
        orders={orders}
        wishlistCount={wishlist.length}
        activeCoupon={couponCode}
        onClose={() => setRewardsOpen(false)}
        onApplyCoupon={(code) => setCouponCode(code)}
        onOpenBusinessJoin={() => openBusiness('join')}
        onToast={showToast}
      />

      {toastMsg && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </div>
  );
};

export default App;
