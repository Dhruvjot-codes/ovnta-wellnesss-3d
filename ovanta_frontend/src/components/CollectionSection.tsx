import React, { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Category, Product } from '../types';
import { ProductCard } from './ProductCard';
import { ProductArtwork } from './ProductArtwork';
import { formatINR } from '../services/storeApi';

export type SortOption = 'featured' | 'best' | 'low' | 'high' | 'az' | 'new';

interface CollectionSectionProps {
  products: Product[];
  allProducts: Product[];
  categories: Category[];
  selectedCategory: string;
  selectedHerb: string | null;
  searchQuery: string;
  sortBy: SortOption;
  wishlist: string[];
  getQty: (id: string) => number;
  onSelectCategory: (catId: string) => void;
  onClearHerb: () => void;
  onClearSearch: () => void;
  onSortChange: (sort: SortOption) => void;
  onOpenProduct: (product: Product) => void;
  onToggleWishlist: (id: string) => void;
  onSetQty: (id: string, qty: number) => void;
}

const CATEGORY_VISUALS: Record<string, { hi: string; en: string; img: string }> = {
  all: { hi: 'सभी उत्पाद', en: 'All Formulations', img: '/images/ayurvedic-medicines-herbs.jpg' },
  'Liver & Digestion': { hi: 'लिवर व पाचन', en: 'Liver & Digestion', img: '/images/cat-liver.jpg' },
  'Heart Care': { hi: 'हृदय स्वास्थ्य', en: 'Heart Care', img: '/images/cat-heart.jpg' },
  'Joint & Bone Care': { hi: 'जोड़ों का स्वास्थ्य', en: 'Joint & Bone Care', img: '/images/cat-joint.jpg' },
  "Men's Health": { hi: 'पुरुष स्वास्थ्य', en: "Men's Health", img: '/images/cat-men.jpg' },
  'Kidney & Urinary': { hi: 'किडनी व मूत्र', en: 'Kidney & Urinary', img: '/images/cat-kidney.jpg' },
  'Weight Care': { hi: 'वजन नियंत्रण', en: 'Weight Care', img: '/images/cat-weight.jpg' },
  'Respiratory Care': { hi: 'श्वसन स्वास्थ्य', en: 'Respiratory Care', img: '/images/cat-respiratory.jpg' },
  'Energy & Mind': { hi: 'ऊर्जा व मस्तिष्क', en: 'Energy & Mind', img: '/images/guide-article-mind.jpg' },
  'Thyroid & Glands': { hi: 'थायरॉइड व ग्रंथि', en: 'Thyroid & Glands', img: '/images/cat-women.jpg' },
  'Hair Care': { hi: 'बालों की देखभाल', en: 'Hair Care', img: '/images/cat-hair.jpg' },
  'Eye & Oral Care': { hi: 'आँख व मुख', en: 'Eye & Oral Care', img: '/images/cat-eye-oral.jpg' },
  Combos: { hi: 'फैमिली कॉम्बो', en: 'Combos & Packs', img: '/images/process-delivery.jpg' },
};

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  products,
  allProducts,
  categories,
  selectedCategory,
  selectedHerb,
  searchQuery,
  sortBy,
  wishlist,
  getQty,
  onSelectCategory,
  onClearHerb,
  onClearSearch,
  onSortChange,
  onOpenProduct,
  onToggleWishlist,
  onSetQty,
}) => {
  const railRef = useRef<HTMLDivElement>(null);
  const dailyCombo = allProducts.find((p) => p.id === 'daily-care-combo');
  const familyPack = allProducts.find((p) => p.id === 'family-wellness-pack');

  const scrollRail = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 460, behavior: 'smooth' });
  };

  return (
    <section id="collection" className="section collection-section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Shop by Wellness Need</span>
            <h2>The OVNTA Formulation Collection</h2>
            <p>
              Select a wellness focus below, view its real Ayurvedic herbs &amp;
              specialty, or add directly to your bag.
            </p>
          </div>
          <div className="sort-wrap">
            <label htmlFor="collection-sort" className="sort-label">
              Sort by
            </label>
            <select
              id="collection-sort"
              className="sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
            >
              <option value="featured">Featured</option>
              <option value="best">Best Sellers</option>
              <option value="new">Newest Launches</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="az">Name: A to Z</option>
            </select>
          </div>
        </div>

        <div className="visual-cat-rail-shell">
          <button
            type="button"
            className="rail-nav-btn rail-nav-btn--prev"
            aria-label="Scroll categories left"
            onClick={() => scrollRail(-1)}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>

          <div
            ref={railRef}
            className="visual-cat-rail"
            role="tablist"
            aria-label="Filter formulations by visual health category"
          >
            {categories.map((cat) => {
              const visual = CATEGORY_VISUALS[cat.id] || CATEGORY_VISUALS.all;
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`visual-topic-card visual-topic-card--rail ${active ? 'is-active' : ''}`}
                  onClick={() => onSelectCategory(cat.id)}
                >
                  <div className="visual-topic-img">
                    <img
                      src={visual.img}
                      alt={visual.en}
                      width={136}
                      height={92}
                      loading="lazy"
                    />
                  </div>
                  <div className="visual-topic-foot">
                    <div className="visual-topic-labels">
                      <strong lang="hi">{visual.hi}</strong>
                      <span>{visual.en}</span>
                    </div>
                    <span className="visual-topic-arrow" aria-hidden="true">
                      <ArrowRight size={13} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="rail-nav-btn rail-nav-btn--next"
            aria-label="Scroll categories right"
            onClick={() => scrollRail(1)}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>

        {(selectedHerb || searchQuery.trim() || selectedCategory !== 'all') && (
          <div className="active-filters" aria-live="polite">
            <span className="filter-count">
              Showing <strong>{products.length}</strong> formulations
            </span>
            {selectedCategory !== 'all' && (
              <button
                type="button"
                className="active-filter-chip"
                onClick={() => onSelectCategory('all')}
              >
                <span>Category: {selectedCategory}</span>
                <X size={13} aria-hidden="true" />
              </button>
            )}
            {selectedHerb && (
              <button
                type="button"
                className="active-filter-chip"
                onClick={onClearHerb}
              >
                <span>Botanical: {selectedHerb}</span>
                <X size={13} aria-hidden="true" />
              </button>
            )}
            {searchQuery.trim() && (
              <button
                type="button"
                className="active-filter-chip"
                onClick={onClearSearch}
              >
                <span>Search: “{searchQuery}”</span>
                <X size={13} aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        {products.length > 0 ? (
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                qtyInCart={getQty(product.id)}
                isWishlisted={wishlist.includes(product.id)}
                onOpenProduct={onOpenProduct}
                onToggleWishlist={onToggleWishlist}
                onSetQty={onSetQty}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No formulations match this filter</h3>
            <p>Try clearing your search or switching back to all formulations.</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onSelectCategory('all');
                onClearHerb();
                onClearSearch();
              }}
            >
              Show All {allProducts.length} Formulations
            </button>
          </div>
        )}

        {dailyCombo && familyPack && (
          <div className="combos-showcase">
            <div className="combo-banner combo-banner--emerald">
              <div className="combo-copy">
                <span className="combo-tag">
                  Save {formatINR(dailyCombo.mrp - dailyCombo.price)}
                </span>
                <h3>{dailyCombo.name}</h3>
                <p>{dailyCombo.enShort}</p>
                <div className="combo-price-row">
                  <strong>{formatINR(dailyCombo.price)}</strong>
                  <s>{formatINR(dailyCombo.mrp)}</s>
                </div>
                <div className="combo-actions">
                  <button
                    type="button"
                    className="btn btn-gold btn-sm"
                    onClick={() => onSetQty(dailyCombo.id, getQty(dailyCombo.id) + 1)}
                  >
                    Add Bundle to Bag
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-light btn-sm"
                    onClick={() => onOpenProduct(dailyCombo)}
                  >
                    View Combo Herbs
                  </button>
                </div>
              </div>
              <div className="combo-art">
                <ProductArtwork product={dailyCombo} className="combo-img" />
              </div>
            </div>

            <div className="combo-banner combo-banner--gold">
              <div className="combo-copy">
                <span className="combo-tag combo-tag--dark">
                  Best Value · Save {formatINR(familyPack.mrp - familyPack.price)}
                </span>
                <h3>{familyPack.name}</h3>
                <p>{familyPack.enShort}</p>
                <div className="combo-price-row">
                  <strong>{formatINR(familyPack.price)}</strong>
                  <s>{formatINR(familyPack.mrp)}</s>
                </div>
                <div className="combo-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onSetQty(familyPack.id, getQty(familyPack.id) + 1)}
                  >
                    Add Family Pack
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost-dark btn-sm"
                    onClick={() => onOpenProduct(familyPack)}
                  >
                    View Pack Details
                  </button>
                </div>
              </div>
              <div className="combo-art">
                <ProductArtwork product={familyPack} className="combo-img" />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
