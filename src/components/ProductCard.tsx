import React from 'react';
import { Box, Heart, Minus, Plus } from 'lucide-react';
import type { Product } from '../types';
import { ProductArtwork } from './ProductArtwork';
import { discountPercent, formatINR } from '../services/storeApi';

interface ProductCardProps {
  product: Product;
  qtyInCart: number;
  isWishlisted: boolean;
  onOpenProduct: (product: Product, startIn3D?: boolean) => void;
  onToggleWishlist: (productId: string) => void;
  onSetQty: (productId: string, nextQty: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  qtyInCart,
  isWishlisted,
  onOpenProduct,
  onToggleWishlist,
  onSetQty,
}) => {
  const off = discountPercent(product);

  return (
    <article className="product-card">
      <div className="product-media">
        <button
          type="button"
          className="product-media-trigger"
          onClick={() => onOpenProduct(product, false)}
          aria-label={`View details for ${product.name}`}
        >
          <ProductArtwork product={product} className="product-img" />
        </button>

        {product.best ? (
          <span className="product-badge badge-best">Best Seller</span>
        ) : product.isNew ? (
          <span className="product-badge badge-new">New</span>
        ) : null}

        <div className="product-quick-actions">
          <button
            type="button"
            className="quick-3d-btn"
            onClick={() => onOpenProduct(product, true)}
            aria-label={`Inspect ${product.name} in 3D`}
            title="Inspect 3D bottle"
          >
            <Box size={14} aria-hidden="true" />
            <span>3D</span>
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
          <span className="product-cat">{product.cat}</span>
          <span className="product-size">{product.size}</span>
        </div>

        <h3 className="product-title">
          <button
            type="button"
            className="product-title-btn"
            onClick={() => onOpenProduct(product, false)}
          >
            {product.name}
          </button>
        </h3>

        <p className="product-summary">{product.enShort}</p>

        <div className="product-foot">
          <div className="product-price">
            <div className="price-main">
              <strong>{formatINR(product.price)}</strong>
              <s>{formatINR(product.mrp)}</s>
            </div>
            {off > 0 && <span className="price-off">{off}% OFF</span>}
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
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
