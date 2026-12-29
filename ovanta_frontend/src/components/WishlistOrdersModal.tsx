import React, { useEffect, useRef } from 'react';
import { Heart, PackageCheck, Plus, X } from 'lucide-react';
import type { Order, Product } from '../types';
import { formatINR } from '../services/storeApi';
import { ProductArtwork } from './ProductArtwork';

interface WishlistOrdersModalProps {
  mode: 'wishlist' | 'orders' | null;
  products: Product[];
  wishlist: string[];
  orders: Order[];
  onClose: () => void;
  onAddToCart: (id: string) => void;
  onToggleWishlist: (id: string) => void;
  onOpenProduct: (p: Product) => void;
}

export const WishlistOrdersModal: React.FC<WishlistOrdersModalProps> = ({
  mode,
  products,
  wishlist,
  orders,
  onClose,
  onAddToCart,
  onToggleWishlist,
  onOpenProduct,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (mode && !dlg.open) {
      dlg.showModal();
    } else if (!mode && dlg.open) {
      dlg.close();
    }
  }, [mode]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const handleClose = () => onClose();
    dlg.addEventListener('close', handleClose);
    return () => dlg.removeEventListener('close', handleClose);
  }, [onClose]);

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog modal-dialog--compact"
      aria-labelledby="aux-modal-title"
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="modal-shell">
        <div className="modal-topbar">
          <div className="modal-breadcrumb">
            {mode === 'wishlist' ? (
              <>
                <Heart size={15} aria-hidden="true" />
                <span>Saved Formulations</span>
              </>
            ) : (
              <>
                <PackageCheck size={15} aria-hidden="true" />
                <span>Order History (Local Demo)</span>
              </>
            )}
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close panel"
            autoFocus
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <h1 id="aux-modal-title" className="aux-title">
          {mode === 'wishlist' ? 'Your Wellness Wishlist' : 'My Recent Orders'}
        </h1>

        {mode === 'wishlist' &&
          (savedProducts.length === 0 ? (
            <p className="aux-empty">
              No saved formulations yet. Tap the heart icon on any product to bookmark
              it here.
            </p>
          ) : (
            <ul className="aux-list">
              {savedProducts.map((p) => (
                <li key={p.id} className="aux-row">
                  <div className="aux-thumb">
                    <ProductArtwork product={p} className="aux-thumb-img" />
                  </div>
                  <div className="aux-info">
                    <button
                      type="button"
                      className="aux-name-btn"
                      onClick={() => {
                        onClose();
                        onOpenProduct(p);
                      }}
                    >
                      {p.name}
                    </button>
                    <small>
                      {p.size} · MRP {formatINR(p.mrp || p.price)}
                    </small>
                  </div>
                  <div className="aux-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onAddToCart(p.id)}
                    >
                      <Plus size={14} aria-hidden="true" /> Add
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => onToggleWishlist(p.id)}
                      aria-label={`Remove ${p.name} from wishlist`}
                    >
                      <X size={16} aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ))}

        {mode === 'orders' &&
          (orders.length === 0 ? (
            <p className="aux-empty">
              No orders placed in this browser yet. Complete a demo checkout to preview
              live order tracking here.
            </p>
          ) : (
            <ul className="orders-list">
              {orders.map((ord) => (
                <li key={ord.id} className="order-card">
                  <div className="order-card-head">
                    <strong>{ord.id}</strong>
                    <span className="status-pill">{ord.status}</span>
                  </div>
                  <p className="order-meta">
                    {new Date(ord.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}{' '}
                    · {ord.paymentMethod.toUpperCase()} · {ord.customer.city}
                  </p>
                  <ul className="order-items-mini">
                    {ord.items.map((it) => (
                      <li key={it.id}>
                        {it.name} × {it.qty} — {formatINR(it.price * it.qty)}
                      </li>
                    ))}
                  </ul>
                  <div className="order-total-row">
                    <span>Total Paid</span>
                    <strong>{formatINR(ord.total)}</strong>
                  </div>
                </li>
              ))}
            </ul>
          ))}
      </div>
    </dialog>
  );
};
