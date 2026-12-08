import React, { useState } from 'react';
import {
  ArrowRight,
  Leaf,
  ShieldCheck,
  Sparkles,
  Sprout,
  Truck,
  Wallet,
} from 'lucide-react';
import type { Product } from '../types';
import { ProductArtwork } from './ProductArtwork';
import { formatINR } from '../services/storeApi';

interface HeroSectionProps {
  products: Product[];
  onOpenProduct: (product: Product) => void;
  onAddToCart: (productId: string) => void;
}

const FEATURED_HERO_IDS = [
  'aabha-drops',
  'alkaline-drops',
  'heart-preuro-drops',
  'shudh-shilajit-resin',
  'hair-growth-serum',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  products,
  onOpenProduct,
  onAddToCart,
}) => {
  const featuredList = FEATURED_HERO_IDS.map((id) =>
    products.find((p) => p.id === id)
  ).filter((p): p is Product => Boolean(p));

  const [selectedId, setSelectedId] = useState(
    featuredList[0]?.id || 'aabha-drops'
  );
  const activeProduct =
    featuredList.find((p) => p.id === selectedId) || products[0];

  return (
    <section id="top" className="hero-section">
      <div className="hero-backdrop-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            <span>Classical Ayurveda · Crafted in Ludhiana, Punjab</span>
          </div>

          <h1 id="main-heading" tabIndex={-1}>
            Nature se <em>Future</em> tak. Pure Ayurveda, crafted for{' '}
            <em>everyday vitality</em>.
          </h1>

          <p className="hero-lead">
            Time-honoured Indian botanicals prepared with experienced Ayurvedic
            practitioners into pure wellness drops, resins, and herbal
            formulations—showcasing every real herb inside.
          </p>

          <div className="hero-cta-row">
            <a href="#collection" className="btn btn-gold">
              <span>Explore Collection</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#ayurvedic-craft" className="btn btn-outline-light">
              <Leaf size={17} aria-hidden="true" />
              <span>Meet the Craft &amp; Herbs</span>
            </a>
          </div>

          <dl className="hero-metrics">
            <div>
              <dt>Formulations</dt>
              <dd>{products.length}+ Pure Packs</dd>
            </div>
            <div>
              <dt>Pan-India Dispatch</dt>
              <dd>24h · 3–5 Days</dd>
            </div>
            <div>
              <dt>Flexible Pay</dt>
              <dd>UPI · Cards · COD</dd>
            </div>
          </dl>
        </div>

        <div className="hero-stage-card">
          <div className="hero-stage-header">
            <div>
              <span className="stage-badge">Signature Formulation &amp; Herbs</span>
              <h2>{activeProduct.name}</h2>
              <p>
                {activeProduct.cat} · {activeProduct.size}
              </p>
            </div>
            <div className="stage-price">
              <strong>{formatINR(activeProduct.price)}</strong>
              <s>{formatINR(activeProduct.mrp)}</s>
            </div>
          </div>

          <div className="hero-photo-frame">
            <ProductArtwork
              product={activeProduct}
              className="hero-photo-img"
              priority={true}
            />
            <div className="hero-herb-overlay">
              <Sprout size={14} aria-hidden="true" />
              <span>{activeProduct.enIng}</span>
            </div>
          </div>

          <div
            className="hero-switcher"
            role="group"
            aria-label="Switch featured Ayurvedic formulation"
          >
            {featuredList.map((item) => {
              const active = item.id === activeProduct.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`switcher-pill ${active ? 'is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => setSelectedId(item.id)}
                >
                  <span
                    className="pill-swatch"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />
                  <span>{item.name.replace(/\s+(Drops|Resin|Serum)$/i, '')}</span>
                </button>
              );
            })}
          </div>

          <div className="hero-stage-actions">
            <button
              type="button"
              className="btn btn-ghost-dark btn-sm"
              onClick={() => onOpenProduct(activeProduct)}
            >
              View Herbs &amp; Details
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onAddToCart(activeProduct.id)}
            >
              Add to Bag · {formatINR(activeProduct.price)}
            </button>
          </div>
        </div>
      </div>

      <div className="trust-ribbon">
        <div className="container trust-ribbon-grid">
          <div className="trust-cell">
            <Truck size={20} aria-hidden="true" />
            <div>
              <strong>24-Hour Dispatch</strong>
              <span>Free shipping above ₹499</span>
            </div>
          </div>
          <div className="trust-cell">
            <Sparkles size={20} aria-hidden="true" />
            <div>
              <strong>Classical Botanicals</strong>
              <span>Authentic herbs from Punjab</span>
            </div>
          </div>
          <div className="trust-cell">
            <Wallet size={20} aria-hidden="true" />
            <div>
              <strong>UPI, Cards &amp; COD</strong>
              <span>Seamless Razorpay-ready checkout</span>
            </div>
          </div>
          <div className="trust-cell">
            <ShieldCheck size={20} aria-hidden="true" />
            <div>
              <strong>7-Day Care Promise</strong>
              <span>Direct support at +91 91151-11553</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
