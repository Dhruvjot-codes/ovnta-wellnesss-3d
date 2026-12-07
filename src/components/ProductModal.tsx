import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  CheckCircle2,
  Heart,
  Image as ImageIcon,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  X,
  Zap,
} from 'lucide-react';
import type { Product } from '../types';
import { AyurvedicScene3D } from './AyurvedicScene3D';
import { ProductArtwork } from './ProductArtwork';
import { discountPercent, formatINR, storeApi } from '../services/storeApi';
import { BRAND_CONFIG } from '../data/catalog';

interface ProductModalProps {
  product: Product | null;
  startIn3D: boolean;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (productId: string, qty: number) => void;
  onBuyNow: (productId: string, qty: number) => void;
  onToggleWishlist: (productId: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  startIn3D,
  isWishlisted,
  onClose,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [viewMode, setViewMode] = useState<'photo' | '3d'>('3d');
  const [activeTab, setActiveTab] = useState<'overview' | 'hindi' | 'dosage'>('overview');
  const [qty, setQty] = useState(1);
  const [pincode, setPincode] = useState('');
  const [pinResult, setPinResult] = useState<{
    available: boolean;
    message: string;
    eta: string;
  } | null>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (product) {
      setViewMode(startIn3D || !product.image ? '3d' : 'photo');
      setActiveTab('overview');
      setQty(1);
      setPinResult(null);
      if (!dlg.open) dlg.showModal();
    } else if (dlg.open) {
      dlg.close();
    }
  }, [product, startIn3D]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const handleClose = () => onClose();
    dlg.addEventListener('close', handleClose);
    return () => dlg.removeEventListener('close', handleClose);
  }, [onClose]);

  const pressedOutsideRef = useRef(false);
  const isOutside = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dlg = dialogRef.current;
    if (!dlg) return false;
    const r = dlg.getBoundingClientRect();
    return (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    );
  };

  if (!product) {
    return (
      <dialog
        ref={dialogRef}
        className="modal-dialog modal-dialog--product"
        aria-label="Product details"
      />
    );
  }

  const off = discountPercent(product);

  const checkPin = (e: React.FormEvent) => {
    e.preventDefault();
    setPinResult(storeApi.checkPincodeAvailability(pincode));
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog modal-dialog--product"
      aria-labelledby="product-modal-title"
      onPointerDown={(e) => {
        pressedOutsideRef.current = isOutside(e);
      }}
      onPointerUp={(e) => {
        if (pressedOutsideRef.current && isOutside(e)) {
          dialogRef.current?.close();
        }
      }}
    >
      <div className="modal-shell">
        <div className="modal-topbar">
          <div className="modal-breadcrumb">
            <span>{product.cat}</span>
            <span>·</span>
            <span>{product.size}</span>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close product preview"
            autoFocus
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="product-modal-grid">
          <div className="product-modal-visual">
            <div className="view-toggle" role="tablist" aria-label="Product media mode">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === '3d'}
                className={viewMode === '3d' ? 'is-active' : ''}
                onClick={() => setViewMode('3d')}
              >
                <Box size={15} aria-hidden="true" />
                <span>Interactive 3D</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'photo'}
                className={viewMode === 'photo' ? 'is-active' : ''}
                onClick={() => setViewMode('photo')}
              >
                <ImageIcon size={15} aria-hidden="true" />
                <span>Studio Pack</span>
              </button>
            </div>

            {viewMode === '3d' ? (
              <AyurvedicScene3D
                product={product}
                variant="modal"
                height={380}
                defaultOrbit={true}
              />
            ) : (
              <div className="modal-photo-frame">
                <ProductArtwork product={product} className="modal-photo-img" />
              </div>
            )}
          </div>

          <div className="product-modal-info">
            <h1 id="product-modal-title">{product.name}</h1>

            <div className="modal-price-row">
              <strong>{formatINR(product.price)}</strong>
              <s>{formatINR(product.mrp)}</s>
              {off > 0 && <span className="discount-pill">{off}% OFF</span>}
            </div>

            <p className="modal-tax-note">
              Inclusive of all taxes ·{' '}
              {product.price >= BRAND_CONFIG.freeShippingAbove
                ? 'Qualifies for FREE delivery'
                : `Free delivery above ${formatINR(BRAND_CONFIG.freeShippingAbove)}`}
            </p>

            <div className="modal-tags">
              {product.tags.map((tag) => (
                <span key={tag} className="tag-chip">
                  {tag}
                </span>
              ))}
            </div>

            <div className="modal-qty-actions">
              <div className="qty-stepper qty-stepper--lg">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={15} aria-hidden="true" />
                </button>
                <span>{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                >
                  <Plus size={15} aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                className={`btn btn-outline btn-icon-only ${isWishlisted ? 'is-saved' : ''}`}
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                aria-pressed={isWishlisted}
              >
                <Heart
                  size={18}
                  fill={isWishlisted ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="modal-cta-row">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  onAddToCart(product.id, qty);
                  dialogRef.current?.close();
                }}
              >
                <ShoppingBag size={16} aria-hidden="true" />
                <span>Add to Bag</span>
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  onBuyNow(product.id, qty);
                  dialogRef.current?.close();
                }}
              >
                <Zap size={16} aria-hidden="true" />
                <span>Buy Now · {formatINR(product.price * qty)}</span>
              </button>
            </div>

            <form className="pincode-box" onSubmit={checkPin}>
              <label htmlFor="modal-pincode">
                <MapPin size={14} aria-hidden="true" /> Check Delivery &amp; COD Availability
              </label>
              <div className="pincode-row">
                <input
                  id="modal-pincode"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  pattern="[1-9][0-9]{5}"
                  autoComplete="postal-code"
                  placeholder="Enter 6-digit pincode"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                />
                <button type="submit" className="btn btn-ghost-dark btn-sm">
                  Check
                </button>
              </div>
              {pinResult && (
                <p
                  className={`pin-feedback ${pinResult.available ? 'is-ok' : 'is-bad'}`}
                  role="status"
                  aria-live="polite"
                >
                  {pinResult.message}
                  {pinResult.eta ? ` (${pinResult.eta})` : ''}
                </p>
              )}
            </form>

            <div className="detail-tabs" role="tablist" aria-label="Product information">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'overview'}
                className={activeTab === 'overview' ? 'is-active' : ''}
                onClick={() => setActiveTab('overview')}
              >
                English Overview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'hindi'}
                className={activeTab === 'hindi' ? 'is-active' : ''}
                onClick={() => setActiveTab('hindi')}
              >
                आयुर्वेदिक विवरण (Hindi)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'dosage'}
                className={activeTab === 'dosage' ? 'is-active' : ''}
                onClick={() => setActiveTab('dosage')}
              >
                Dosage &amp; Pack Specs
              </button>
            </div>

            <div className="detail-tab-body">
              {activeTab === 'overview' && (
                <>
                  <p>{product.enDesc}</p>
                  <h4>Key Benefits</h4>
                  <ul className="modal-benefits">
                    {product.enBenefits.map((b) => (
                      <li key={b}>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="ing-line">
                    <strong>Key Botanicals:</strong> {product.enIng}
                  </p>
                </>
              )}

              {activeTab === 'hindi' && (
                <div lang="hi">
                  <p>{product.desc}</p>
                  <h4>मुख्य लाभ एवं उपयोग</h4>
                  <ul className="modal-benefits">
                    {product.benefits.map((b) => (
                      <li key={b}>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="ing-line">
                    <strong>मुख्य घटक:</strong> {product.ing}
                  </p>
                  {product.tagline && (
                    <p className="hindi-tagline">
                      <strong>{product.tagline}</strong>
                    </p>
                  )}
                </div>
              )}

              {activeTab === 'dosage' && (
                <>
                  <p>
                    <strong>Suggested Use:</strong> {product.enHow}
                  </p>
                  <p lang="hi" className="hindi-sub">
                    <strong>सेवन / उपयोग विधि:</strong> {product.how}
                  </p>
                  {product.caution && (
                    <p className="caution-note" lang="hi">
                      <strong>सावधानी:</strong> {product.caution}
                    </p>
                  )}
                  <table className="specs-table">
                    <tbody>
                      <tr>
                        <th scope="row">Brand</th>
                        <td>OVNTA Wellnesss</td>
                      </tr>
                      <tr>
                        <th scope="row">Pack Size</th>
                        <td>{product.size}</td>
                      </tr>
                      <tr>
                        <th scope="row">Form</th>
                        <td>{product.formLabel || product.form}</td>
                      </tr>
                      <tr>
                        <th scope="row">Origin</th>
                        <td>Ludhiana, Punjab, India</td>
                      </tr>
                    </tbody>
                  </table>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
};
