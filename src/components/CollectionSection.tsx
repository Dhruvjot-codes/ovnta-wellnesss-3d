import React from 'react';
import {
  Activity,
  Bone,
  Droplets,
  Eye,
  Flower2,
  Gift,
  HeartPulse,
  Leaf,
  Shield,
  Sparkle,
  Sparkles,
  Wind,
  X,
  Zap,
} from 'lucide-react';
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

const ICON_MAP: Record<string, React.FC<{ size?: number }>> = {
  Sparkles,
  Leaf,
  HeartPulse,
  Bone,
  Shield,
  Droplets,
  Activity,
  Wind,
  Zap,
  Flower2,
  Sparkle,
  Eye,
  Gift,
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
  const dailyCombo = allProducts.find((p) => p.id === 'daily-care-combo');
  const familyPack = allProducts.find((p) => p.id === 'family-wellness-pack');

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

        <div className="category-rail" role="tablist" aria-label="Wellness categories">
          {categories.map((cat) => {
            const Icon = ICON_MAP[cat.iconName] || Sparkles;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`category-pill ${active ? 'is-active' : ''}`}
                onClick={() => onSelectCategory(cat.id)}
              >
                <span className="cat-icon" aria-hidden="true">
                  <Icon size={17} />
                </span>
                <span className="cat-text">
                  <strong>{cat.name}</strong>
                  <small>{cat.tagline}</small>
                </span>
              </button>
            );
          })}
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
