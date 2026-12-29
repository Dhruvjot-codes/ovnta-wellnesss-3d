import React, { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Category, Product } from '../types';
import { ProductCard } from './ProductCard';
import { ResilientImage } from './ResilientImage';
import { useThumbAtlas, type ThumbAtlas } from '../data/thumbAtlas';
import { useTranslation } from '../i18n/LanguageContext';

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

const CATEGORY_VISUALS: Record<string, { hi: string; en: string; img?: string; thumbKey?: keyof ThumbAtlas }> = {
  all: { hi: 'सभी प्रोडक्ट्स', en: 'All Formulations', img: '/images/ayurvedic-medicines-herbs.webp' },
  'Liver & Digestion': { hi: 'लिवर और पेट', en: 'Liver & Digestion', thumbKey: 'catLiver' },
  'Heart Care': { hi: 'दिल की सेहत', en: 'Heart Care', thumbKey: 'catHeart' },
  'Joint & Bone Care': { hi: 'जोड़ों का दर्द', en: 'Joint & Bone Care', thumbKey: 'catJoint' },
  "Men's Health": { hi: 'पुरुषों की सेहत', en: "Men's Health", thumbKey: 'catMen' },
  'Kidney & Urinary': { hi: 'किडनी और पेशाब', en: 'Kidney & Urinary', thumbKey: 'catKidney' },
  'Weight Care': { hi: 'वज़न कंट्रोल', en: 'Weight Care', thumbKey: 'catWeight' },
  'Respiratory Care': { hi: 'सांस और गला', en: 'Respiratory Care', thumbKey: 'catRespiratory' },
  'Energy & Mind': { hi: 'ताकत और दिमाग', en: 'Energy & Mind', img: '/images/guide-article-mind.webp' },
  'Thyroid & Glands': { hi: 'थायरॉइड देखभाल', en: 'Thyroid & Glands', thumbKey: 'catWomen' },
  'Hair Care': { hi: 'बालों की देखभाल', en: 'Hair Care', thumbKey: 'catHair' },
  'Eye & Oral Care': { hi: 'आंख और दांत', en: 'Eye & Oral Care', thumbKey: 'catEyeOral' },
  Combos: { hi: 'फैमिली कॉम्बो', en: 'Combos & Packs', thumbKey: 'processDelivery' },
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
  const { lang, t } = useTranslation();
  const thumbs = useThumbAtlas();
  const comboProducts = allProducts.filter((p) => p.cat === 'Combos');

  const scrollRail = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 460, behavior: 'smooth' });
  };

  return (
    <section id="collection" className="section collection-section">
      <div className="container">
        <div className="section-head" data-reveal="up">
          <div>
            <span className="eyebrow">{t.collection.eyebrow}</span>
            <h2>{t.collection.title}</h2>
            <p>{t.collection.subtitle}</p>
          </div>
          <div className="sort-wrap">
            <label htmlFor="collection-sort" className="sort-label">
              {t.collection.sortBy}
            </label>
            <select
              id="collection-sort"
              className="sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
            >
              <option value="featured">{t.collection.sortOptions.featured}</option>
              <option value="best">{t.collection.sortOptions.best}</option>
              <option value="new">{t.collection.sortOptions.new}</option>
              <option value="low">{t.collection.sortOptions.low}</option>
              <option value="high">{t.collection.sortOptions.high}</option>
              <option value="az">{t.collection.sortOptions.az}</option>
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
              const loc = t.collection.categories[cat.id];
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
                    {visual.thumbKey ? (
                      <img
                        src={thumbs[visual.thumbKey]}
                        alt={loc ? loc.label : visual.en}
                        width={136}
                        height={92}
                        decoding="async"
                      />
                    ) : (
                      <ResilientImage
                        src={visual.img!}
                        alt={loc ? loc.label : visual.en}
                        width={136}
                        height={92}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </div>
                  <div className="visual-topic-foot">
                    <div className="visual-topic-labels">
                      <strong lang={lang}>{loc ? loc.label : visual.hi}</strong>
                      <span>{loc ? loc.sub : visual.en}</span>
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
                <span>{selectedCategory}</span>
                <X size={13} aria-hidden="true" />
              </button>
            )}
            {selectedHerb && (
              <button
                type="button"
                className="active-filter-chip"
                onClick={onClearHerb}
              >
                <span>{t.collection.botanicalFilter}: {selectedHerb}</span>
                <X size={13} aria-hidden="true" />
              </button>
            )}
            {searchQuery.trim() && (
              <button
                type="button"
                className="active-filter-chip"
                onClick={onClearSearch}
              >
                <span>{t.collection.searchFilter}: “{searchQuery}”</span>
                <X size={13} aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        {products.length > 0 ? (
          <div className="products-grid">
            {products.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                qtyInCart={getQty(product.id)}
                isWishlisted={wishlist.includes(product.id)}
                priority={idx < 8}
                onOpenProduct={onOpenProduct}
                onToggleWishlist={onToggleWishlist}
                onSetQty={onSetQty}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>{t.collection.emptyTitle}</h3>
            <p>{t.collection.emptyDesc}</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onSelectCategory('all');
                onClearHerb();
                onClearSearch();
              }}
            >
              {t.collection.showAllPrefix} ({allProducts.length})
            </button>
          </div>
        )}

        {comboProducts.length > 0 && (
          <div className="combos-showcase-section">
            <div className="section-head combos-head">
              <div>
                <span className="eyebrow">{t.collection.combosEyebrow}</span>
                <h3>{t.collection.combosTitle}</h3>
              </div>
            </div>
            <div className="combos-cards-grid">
              {comboProducts.map((combo) => (
                <ProductCard
                  key={combo.id}
                  product={combo}
                  qtyInCart={getQty(combo.id)}
                  isWishlisted={wishlist.includes(combo.id)}
                  onOpenProduct={onOpenProduct}
                  onToggleWishlist={onToggleWishlist}
                  onSetQty={onSetQty}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
