import React from 'react';
import { Eye, Heart, Minus, Plus } from 'lucide-react';
import type { Product } from '../types';
import { ProductArtwork } from './ProductArtwork';
import { formatINR } from '../services/storeApi';
import { useTranslation } from '../i18n/LanguageContext';

interface ProductCardProps {
  product: Product;
  qtyInCart: number;
  isWishlisted: boolean;
  priority?: boolean;
  onOpenProduct: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onSetQty: (productId: string, nextQty: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  qtyInCart,
  isWishlisted,
  priority = false,
  onOpenProduct,
  onToggleWishlist,
  onSetQty,
}) => {
  const { lang, t } = useTranslation();
  const catLabel = t.collection.categories[product.cat]?.label || product.cat;
  const summaryText = lang === 'hi' ? product.short || product.enShort : product.enShort;

  return (
    <article className="product-card">
      <div className="product-media">
        <button
          type="button"
          className="product-media-trigger"
          onClick={() => onOpenProduct(product)}
          aria-label={`View details for ${product.name}`}
        >
          <ProductArtwork product={product} className="product-img" priority={priority} />
        </button>

        {product.best ? (
          <span className="product-badge badge-best">{t.product.bestBadge}</span>
        ) : product.isNew ? (
          <span className="product-badge badge-new">{t.product.newBadge}</span>
        ) : null}

        <div className="product-quick-actions">
          <button
            type="button"
            className="quick-3d-btn"
            onClick={() => onOpenProduct(product)}
            aria-label={`Quick view ${product.name}`}
            title="Quick view herbs & details"
          >
            <Eye size={14} aria-hidden="true" />
            <span>{t.product.viewBtn}</span>
          </button>

          <button
            type="button"
            className={`wish-btn ${isWishlisted ? 'is-saved' : ''}`}
            onClick={() => onToggleWishlist(product.id)}
            aria-label={
              isWishlisted
                ? `Remove ${product.name} from wishlist`
                : `Save ${product.name} to wishlist`
            }
            aria-pressed={isWishlisted}
          >
            <Heart
              size={16}
              fill={isWishlisted ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      <div className="product-body">
        <div className="product-meta">
          <span className="product-cat">{catLabel}</span>
          <span className="product-size">{product.size}</span>
        </div>

        <h3 className="product-title">
          <button
            type="button"
            className="product-title-btn"
            onClick={() => onOpenProduct(product)}
          >
            {product.name}
          </button>
        </h3>

        <p className="product-summary" lang={lang === 'hi' ? 'hi' : 'en'}>{summaryText}</p>

        <div className="product-foot">
          <div className="product-price">
            <div className="price-main">
              <span className="mrp-label">{t.product.mrp}</span>
              <strong>{formatINR(product.mrp || product.price)}</strong>
            </div>
          </div>

          {qtyInCart > 0 ? (
            <div className="qty-stepper" aria-label={`Quantity for ${product.name}`}>
              <button
                type="button"
                onClick={() => onSetQty(product.id, qtyInCart - 1)}
                aria-label={`Decrease quantity of ${product.name}`}
              >
                <Minus size={14} aria-hidden="true" />
              </button>
              <span aria-live="polite">{qtyInCart}</span>
              <button
                type="button"
                onClick={() => onSetQty(product.id, qtyInCart + 1)}
                aria-label={`Increase quantity of ${product.name}`}
              >
                <Plus size={14} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="add-btn"
              onClick={() => onSetQty(product.id, 1)}
            >
              <Plus size={15} aria-hidden="true" />
              <span>{t.product.addBtn}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
