import React, { useEffect, useRef } from 'react';
import {
  Award,
  CheckCircle2,
  Gift,
  ShoppingBag,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import type { Order } from '../types';
import { formatINR } from '../services/storeApi';

interface RewardsModalProps {
  open: boolean;
  orders: Order[];
  wishlistCount: number;
  activeCoupon: string;
  onClose: () => void;
  onApplyCoupon: (code: string) => void;
  onOpenBusinessJoin: () => void;
  onToast: (msg: string) => void;
}

export const RewardsModal: React.FC<RewardsModalProps> = ({
  open,
  orders,
  wishlistCount,
  activeCoupon,
  onClose,
  onApplyCoupon,
  onOpenBusinessJoin,
  onToast,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      dlg.showModal();
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open]);

  const totalSpent = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);
  const orderPoints = Math.floor(totalSpent / 100) * 50;
  const welcomePoints = 100;
  const totalPoints = welcomePoints + orderPoints + wishlistCount * 15;
  const nextMilestone = totalPoints < 500 ? 500 : 1000;
  const progressPct = Math.min(100, Math.round((totalPoints / nextMilestone) * 100));
  const tierName =
    totalPoints >= 500 ? 'Gold Ayurveda Patron' : 'Emerald Wellness Member';

  const applyAndClose = (code: string) => {
    onApplyCoupon(code);
    onToast(`Reward voucher ${code} applied to your bag!`);
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog modal-dialog--portal"
      aria-labelledby="rewards-modal-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="modal-shell">
        <div className="modal-topbar">
          <div className="modal-breadcrumb">
            <Award size={16} aria-hidden="true" />
            <span>OVNTA Wellnesss Rewards Club</span>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close Rewards"
            autoFocus
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <h1 id="rewards-modal-title" className="aux-title">
          Your OVNTA Rewards &amp; Privilege Perks
        </h1>

        <div className="rewards-balance-card">
          <div className="rewards-bal-top">
            <div>
              <span className="rewards-tier-tag">{tierName}</span>
              <div className="rewards-points-val">
                <strong>{totalPoints}</strong>
                <span>Wellness Points</span>
              </div>
              <small>
                Includes 100 welcome points +{' '}
                {orders.length > 0
                  ? `${formatINR(totalSpent)} order rewards`
                  : 'place your first order to earn 50 pts / ₹100'}
              </small>
            </div>
            <div className="rewards-trophy" aria-hidden="true">
              <Sparkles size={30} />
            </div>
          </div>

          <div className="rewards-progress-wrap">
            <div className="rewards-progress-meta">
              <span>Progress to {nextMilestone} Pts Tier</span>
              <span>{progressPct}%</span>
            </div>
            <div className="rewards-progress-track" role="progressbar" aria-valuenow={progressPct} aria-valuemin={0} aria-valuemax={100}>
              <div className="rewards-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        </div>

        <h2 className="rewards-subhead">Unlocked Member Rewards</h2>
        <div className="rewards-perks-grid">
          <div className="reward-perk-card">
            <span className="perk-pts">100 Pts Unlocked</span>
            <strong>10% OFF Sitewide</strong>
            <p>Instant privilege voucher valid across all Ayurvedic drops &amp; combos.</p>
            <button
              type="button"
              className={`btn btn-sm ${activeCoupon === 'OVNTA10' ? 'btn-gold' : 'btn-primary'}`}
              onClick={() => applyAndClose('OVNTA10')}
            >
              <CheckCircle2 size={14} aria-hidden="true" />
              <span>{activeCoupon === 'OVNTA10' ? 'Applied: OVNTA10' : 'Redeem OVNTA10'}</span>
            </button>
          </div>

          <div className="reward-perk-card">
            <span className="perk-pts">Welcome Perk</span>
            <strong>Flat ₹50 OFF (₹399+)</strong>
            <p>Ideal reward saving when reordering single bottles &amp; daily drops.</p>
            <button
              type="button"
              className={`btn btn-sm ${activeCoupon === 'WELCOME50' ? 'btn-gold' : 'btn-primary'}`}
              onClick={() => applyAndClose('WELCOME50')}
            >
              <Gift size={14} aria-hidden="true" />
              <span>{activeCoupon === 'WELCOME50' ? 'Applied: WELCOME50' : 'Redeem WELCOME50'}</span>
            </button>
          </div>

          <div className="reward-perk-card reward-perk-card--partner">
            <span className="perk-pts">Partner Circle</span>
            <strong>+200 Bonus Pts + Wholesale Tier</strong>
            <p>Become a verified OVNTA Business Partner for extra rewards &amp; wholesale margins.</p>
            <button
              type="button"
              className="btn btn-cream-outline btn-sm"
              onClick={() => {
                onClose();
                onOpenBusinessJoin();
              }}
            >
              <UserPlus size={14} aria-hidden="true" />
              <span>Join Business Program</span>
            </button>
          </div>
        </div>

        <div className="rewards-earn-strip">
          <ShoppingBag size={18} aria-hidden="true" />
          <span>
            Earn <strong>50 Wellness Points per ₹100</strong> spent on every order,
            plus <strong>15 Points</strong> per saved formulation.
          </span>
        </div>
      </div>
    </dialog>
  );
};
