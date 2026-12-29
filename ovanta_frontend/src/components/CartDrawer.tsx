import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import type { CartItem, Product } from '../types';
import {
  calculateCartTotals,
  formatINR,
  validateCouponCode,
} from '../services/storeApi';
import { BRAND_CONFIG } from '../data/catalog';
import { ProductArtwork } from './ProductArtwork';

interface CartDrawerProps {
  open: boolean;
  cart: CartItem[];
  products: Product[];
  couponCode: string;
  onClose: () => void;
  onSetQty: (id: string, qty: number) => void;
  onApplyCoupon: (code: string) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  cart,
  products,
  couponCode,
  onClose,
  onSetQty,
  onApplyCoupon,
  onCheckout,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [couponInput, setCouponInput] = useState(couponCode);
  const [couponFeedback, setCouponFeedback] = useState<{
    valid: boolean;
    message: string;
  } | null>(null);

  useEffect(() => {
    setCouponInput(couponCode);
  }, [couponCode]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      dlg.showModal();
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const handleClose = () => onClose();
    dlg.addEventListener('close', handleClose);
    return () => dlg.removeEventListener('close', handleClose);
  }, [onClose]);

  const totals = calculateCartTotals(cart, 'upi', couponCode, products);
  const freeProgress = Math.min(
    100,
    Math.round((totals.afterCoupon / BRAND_CONFIG.freeShippingAbove) * 100)
  );

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateCouponCode(couponInput, totals.subtotal);
    setCouponFeedback({ valid: res.valid, message: res.message });
    if (res.valid) {
      onApplyCoupon(res.normalized);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="cart-drawer-dialog"
      aria-labelledby="cart-drawer-title"
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="cart-drawer-sheet">
        <div className="cart-drawer-head">
          <div className="cart-head-title">
            <ShoppingBag size={19} aria-hidden="true" />
            <h1 id="cart-drawer-title">Your Wellness Bag ({totals.count})</h1>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close shopping bag"
            autoFocus
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {totals.lines.length > 0 && (
          <div className="shipping-meter">
            <p>
              {totals.freeShippingRemaining === 0
                ? 'Unlocked: Complimentary Pan-India delivery!'
                : `Add ${formatINR(totals.freeShippingRemaining)} more for FREE Pan-India shipping`}
            </p>
            <div className="meter-track" aria-hidden="true">
              <div className="meter-fill" style={{ width: `${freeProgress}%` }} />
            </div>
          </div>
        )}

        <div className="cart-drawer-body">
          {totals.lines.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={40} aria-hidden="true" />
              <h2>Your bag is empty</h2>
              <p>
                Explore our Ayurvedic drops, resins, or combo bundles and add them to
                your bag.
              </p>
              <button type="button" className="btn btn-primary" onClick={onClose}>
                Browse Formulations
              </button>
            </div>
          ) : (
            <ul className="cart-items-list">
              {totals.lines.map(({ product, qty }) => (
                <li key={product.id} className="cart-item-row">
                  <div className="cart-thumb">
                    <ProductArtwork product={product} className="cart-thumb-img" />
                  </div>
                  <div className="cart-item-info">
                    <strong>{product.name}</strong>
                    <small>{product.size}</small>
                    <div className="cart-item-price">
                      <span>{formatINR((product.mrp || product.price) * qty)}</span>
                      <button
                        type="button"
                        className="remove-link"
                        onClick={() => onSetQty(product.id, 0)}
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 size={13} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <div className="qty-stepper">
                    <button
                      type="button"
                      onClick={() => onSetQty(product.id, qty - 1)}
                      aria-label={`Decrease ${product.name}`}
                    >
                      <Minus size={13} aria-hidden="true" />
                    </button>
                    <span>{qty}</span>
                    <button
                      type="button"
                      onClick={() => onSetQty(product.id, qty + 1)}
                      aria-label={`Increase ${product.name}`}
                    >
                      <Plus size={13} aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {totals.lines.length > 0 && (
          <div className="cart-drawer-foot">
            <form className="coupon-bar" onSubmit={handleCouponSubmit}>
              <label htmlFor="cart-coupon" className="visually-hidden">
                Promo code
              </label>
              <Tag size={15} className="coupon-ic" aria-hidden="true" />
              <input
                id="cart-coupon"
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                placeholder="Coupon (OVNTA10 or WELCOME50)"
                autoCorrect="off"
                autoCapitalize="characters"
                spellCheck={false}
              />
              <button type="submit" className="btn btn-ghost-dark btn-sm">
                Apply
              </button>
            </form>

            {couponFeedback && (
              <p
                className={`coupon-msg ${couponFeedback.valid ? 'is-ok' : 'is-bad'}`}
                role="status"
                aria-live="polite"
              >
                {couponFeedback.message}
              </p>
            )}

            <dl className="cart-summary-list">
              <div>
                <dt>Subtotal</dt>
                <dd>{formatINR(totals.subtotal)}</dd>
              </div>
              {totals.couponDiscount > 0 && (
                <div className="is-discount">
                  <dt>Coupon ({couponCode})</dt>
                  <dd>−{formatINR(totals.couponDiscount)}</dd>
                </div>
              )}
              <div>
                <dt>Shipping</dt>
                <dd>{totals.shipping === 0 ? 'FREE' : formatINR(totals.shipping)}</dd>
              </div>
              <div className="is-total">
                <dt>Total</dt>
                <dd>{formatINR(totals.total)}</dd>
              </div>
            </dl>

            <button
              type="button"
              className="btn btn-primary btn-block"
              onClick={onCheckout}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
};
