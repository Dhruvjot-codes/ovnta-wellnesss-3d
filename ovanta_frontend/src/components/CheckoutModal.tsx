import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Lock,
  Smartphone,
  Truck,
  X,
} from 'lucide-react';
import type { CartItem, Order, OrderCustomer, PaymentMethod, Product } from '../types';
import { calculateCartTotals, formatINR, storeApi } from '../services/storeApi';

interface CheckoutModalProps {
  open: boolean;
  cart: CartItem[];
  products: Product[];
  couponCode: string;
  onClose: () => void;
  onOrderSuccess: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  open,
  cart,
  products,
  couponCode,
  onClose,
  onOrderSuccess,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [submitting, setSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [customer, setCustomer] = useState<OrderCustomer>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
  });

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      setCompletedOrder(null);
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

  const totals = calculateCartTotals(cart, paymentMethod, couponCode, products);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }
    setSubmitting(true);
    const order = await storeApi.placeOrder({
      customer,
      cart,
      paymentMethod,
      couponCode,
      catalog: products,
    });
    setSubmitting(false);
    setCompletedOrder(order);
    onOrderSuccess(order);
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog modal-dialog--checkout"
      aria-labelledby="checkout-title"
    >
      <div className="modal-shell">
        <div className="modal-topbar">
          <div className="modal-breadcrumb">
            <Lock size={14} aria-hidden="true" />
            <span>Frontend Checkout Preview · Backend Payment Ready</span>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close checkout"
            autoFocus
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {completedOrder ? (
          <div className="order-success-box">
            <CheckCircle2 size={52} className="success-icon" aria-hidden="true" />
            <h1 id="checkout-title">Order Confirmed ({completedOrder.id})</h1>
            <p>
              Thank you, <strong>{completedOrder.customer.fullName}</strong>! Your
              order has been recorded locally in this frontend demo and is ready to
              wire to your Razorpay &amp; shipping backend.
            </p>
            <div className="order-receipt-card">
              <div>
                <span>Payment Mode</span>
                <strong>{completedOrder.paymentMethod.toUpperCase()}</strong>
              </div>
              <div>
                <span>Delivery City</span>
                <strong>
                  {completedOrder.customer.city} ({completedOrder.customer.pincode})
                </strong>
              </div>
              <div>
                <span>Total Amount</span>
                <strong>{formatINR(completedOrder.total)}</strong>
              </div>
            </div>
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Continue Exploring Store
            </button>
          </div>
        ) : (
          <div className="checkout-grid">
            <form className="checkout-form" onSubmit={handleSubmit}>
              <h1 id="checkout-title">Delivery &amp; Payment</h1>

              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="chk-name">
                    Full name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={customer.fullName}
                    onChange={(e) =>
                      setCustomer((c) => ({ ...c, fullName: e.target.value }))
                    }
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="chk-phone">
                    Mobile number <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    inputMode="tel"
                    required
                    pattern="[0-9+\-\s]{10,15}"
                    autoComplete="tel"
                    value={customer.phone}
                    onChange={(e) =>
                      setCustomer((c) => ({ ...c, phone: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="chk-email">
                  Email for order updates <span aria-hidden="true">*</span>
                </label>
                <input
                  id="chk-email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={customer.email}
                  onChange={(e) =>
                    setCustomer((c) => ({ ...c, email: e.target.value }))
                  }
                />
              </div>

              <div className="form-field">
                <label htmlFor="chk-address">
                  Street address / House no. <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="chk-address"
                  rows={2}
                  required
                  autoComplete="street-address"
                  value={customer.address}
                  onChange={(e) =>
                    setCustomer((c) => ({ ...c, address: e.target.value }))
                  }
                />
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="chk-city">
                    City <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="chk-city"
                    type="text"
                    required
                    autoComplete="address-level2"
                    value={customer.city}
                    onChange={(e) =>
                      setCustomer((c) => ({ ...c, city: e.target.value }))
                    }
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="chk-pin">
                    Pincode <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="chk-pin"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    pattern="[1-9][0-9]{5}"
                    required
                    autoComplete="postal-code"
                    value={customer.pincode}
                    onChange={(e) =>
                      setCustomer((c) => ({
                        ...c,
                        pincode: e.target.value.replace(/\D/g, ''),
                      }))
                    }
                  />
                </div>
              </div>

              <fieldset className="pay-methods">
                <legend>Select Payment Method</legend>
                <div className="pay-options">
                  <label className={paymentMethod === 'upi' ? 'is-selected' : ''}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={() => setPaymentMethod('upi')}
                    />
                    <Smartphone size={17} aria-hidden="true" />
                    <span>UPI (GPay / PhonePe)</span>
                  </label>

                  <label className={paymentMethod === 'card' ? 'is-selected' : ''}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                    />
                    <CreditCard size={17} aria-hidden="true" />
                    <span>Cards / NetBanking</span>
                  </label>

                  <label className={paymentMethod === 'cod' ? 'is-selected' : ''}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                    />
                    <Truck size={17} aria-hidden="true" />
                    <span>Cash on Delivery (+₹29)</span>
                  </label>
                </div>
              </fieldset>

              <button
                type="submit"
                className="btn btn-primary btn-block"
                disabled={submitting || totals.lines.length === 0}
              >
                {submitting
                  ? 'Confirming Order…'
                  : `Place Order · ${formatINR(totals.total)}`}
              </button>
            </form>

            <aside className="checkout-summary" aria-label="Order summary">
              <h2>Order Summary ({totals.count} items)</h2>
              <ul className="summary-items">
                {totals.lines.map(({ product, qty }) => (
                  <li key={product.id}>
                    <span>
                      {product.name} × {qty}
                    </span>
                    <strong>{formatINR((product.mrp || product.price) * qty)}</strong>
                  </li>
                ))}
              </ul>
              <dl className="cart-summary-list">
                <div>
                  <dt>Subtotal</dt>
                  <dd>{formatINR(totals.subtotal)}</dd>
                </div>
                {totals.couponDiscount > 0 && (
                  <div className="is-discount">
                    <dt>Discount ({couponCode})</dt>
                    <dd>−{formatINR(totals.couponDiscount)}</dd>
                  </div>
                )}
                <div>
                  <dt>Shipping</dt>
                  <dd>{totals.shipping === 0 ? 'FREE' : formatINR(totals.shipping)}</dd>
                </div>
                {totals.codFee > 0 && (
                  <div>
                    <dt>COD Handling</dt>
                    <dd>{formatINR(totals.codFee)}</dd>
                  </div>
                )}
                <div className="is-total">
                  <dt>Payable Total</dt>
                  <dd>{formatINR(totals.total)}</dd>
                </div>
              </dl>
            </aside>
          </div>
        )}
      </div>
    </dialog>
  );
};
