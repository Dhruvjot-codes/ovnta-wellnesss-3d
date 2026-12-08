import React, { useState } from 'react';
import { Award, CheckCircle2, Info, Leaf, ShoppingBag, Sprout } from 'lucide-react';
import type { Product } from '../types';
import { ProductArtwork } from './ProductArtwork';
import { discountPercent, formatINR } from '../services/storeApi';

interface StudioSectionProps {
  products: Product[];
  onAddToCart: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
}

export const StudioSection: React.FC<StudioSectionProps> = ({
  products,
  onAddToCart,
  onOpenProduct,
}) => {
  const [selectedId, setSelectedId] = useState<string>(
    products[0]?.id || 'aabha-drops'
  );
  const active = products.find((p) => p.id === selectedId) || products[0];

  return (
    <section id="ayurvedic-craft" className="section studio-section">
      <div className="container">
        <div className="craft-makers-grid">
          <figure className="craft-photo-card">
            <img
              src="/images/ayurvedic-craft.jpg"
              alt="Ayurvedic Vaidya and herbal formulator weighing dried medicinal roots on a brass balance scale surrounded by botanical jars"
              width={800}
              height={600}
              loading="lazy"
            />
            <figcaption>
              <strong>Real-Life Ayurvedic Craftsmanship</strong>
              <span>
                Traditional root selection, precision weighing &amp; botanical
                compounding from Punjab
              </span>
            </figcaption>
          </figure>

          <div className="craft-copy-card">
            <span className="eyebrow">Who Builds Ayurveda in Real Life</span>
            <h2>Guided by Experienced Vaidyas &amp; Herbalists</h2>
            <p>
              Behind every OVNTA Wellnesss bottle stands real-world Ayurvedic
              practice—carefully inspecting dried roots, balancing classical
              ratios of Ashwagandha, Giloy, Arjuna, and Triphala, and preserving
              their natural potency without shortcuts.
            </p>

            <div className="craft-specialty-grid">
              <div className="craft-spec">
                <Sprout size={18} aria-hidden="true" />
                <div>
                  <strong>Whole-Botanical Sourcing</strong>
                  <span>Authentic barks, roots, leaves &amp; mineral resins</span>
                </div>
              </div>
              <div className="craft-spec">
                <Award size={18} aria-hidden="true" />
                <div>
                  <strong>Specialty Formulations</strong>
                  <span>Focused care across 12 everyday wellness systems</span>
                </div>
              </div>
            </div>

            <div className="craft-apothecary-banner">
              <img
                src="/images/hero-ayurveda.jpg"
                alt="Traditional brass mortar and pestle surrounded by fresh Tulsi, Giloy, Ashwagandha roots, Amla, cinnamon, cardamom, and herbal drops"
                width={600}
                height={450}
                loading="lazy"
              />
              <div>
                <strong>Brass Khalbatta &amp; Pure Herbs</strong>
                <p>
                  Every drop and resin reflects time-tested preparation—shown
                  with complete Hindi &amp; English botanical clarity.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="section-head specialty-head">
          <div>
            <span className="eyebrow">Specialty &amp; Herbal Gallery</span>
            <h2>Explore Each Formulation With Its Key Herbs</h2>
            <p>
              Select any of our {products.length} Ayurvedic packs below to view its
              studio photograph, real botanical composition, and key benefits.
            </p>
          </div>
        </div>

        <div className="studio-layout">
          <div className="studio-canvas-panel">
            <div className="studio-photo-stage">
              <ProductArtwork product={active} className="studio-photo-img" />
              <div className="studio-photo-caption">
                <Leaf size={15} aria-hidden="true" />
                <span>
                  <strong>Specialty:</strong> {active.cat} ·{' '}
                  {active.tags.join(' · ')}
                </span>
              </div>
            </div>
          </div>

          <div className="studio-detail-panel">
            <div className="studio-selector-wrap">
              <label className="studio-label">
                Choose a formulation ({products.length} available)
              </label>
              <div
                className="studio-pill-rail"
                role="tablist"
                aria-label="Select Ayurvedic formulation"
              >
                {products.map((p) => {
                  const selected = p.id === active.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      className={`studio-prod-pill ${selected ? 'is-selected' : ''}`}
                      onClick={() => setSelectedId(p.id)}
                    >
                      <span
                        className="pill-swatch"
                        style={{ backgroundColor: p.color }}
                        aria-hidden="true"
                      />
                      <span>{p.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="studio-card-info">
              <div className="studio-meta-row">
                <span className="cat-pill">{active.cat}</span>
                <span className="size-pill">{active.size}</span>
                <span className="discount-pill">{discountPercent(active)}% OFF</span>
              </div>

              <h3>{active.name}</h3>
              <p className="studio-en-desc">{active.enDesc}</p>

              <div className="studio-ing-box">
                <strong>
                  <Sprout size={15} aria-hidden="true" /> Key Ayurvedic Herbs
                </strong>
                <p>{active.enIng}</p>
                <p className="hindi-sub" lang="hi">
                  {active.ing}
                </p>
              </div>

              <ul className="studio-benefits">
                {active.enBenefits.slice(0, 3).map((b) => (
                  <li key={b}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="studio-buy-bar">
                <div className="studio-price-block">
                  <strong>{formatINR(active.price)}</strong>
                  <s>{formatINR(active.mrp)}</s>
                  <span>Inclusive of all taxes</span>
                </div>

                <div className="studio-btn-group">
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => onOpenProduct(active)}
                  >
                    <Info size={16} aria-hidden="true" />
                    <span>Full Label &amp; Hindi</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onAddToCart(active.id)}
                  >
                    <ShoppingBag size={16} aria-hidden="true" />
                    <span>Add to Bag</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
