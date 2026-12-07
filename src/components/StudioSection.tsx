import React, { useState } from 'react';
import { Box, CheckCircle2, Info, ShoppingBag } from 'lucide-react';
import type { Product } from '../types';
import { AyurvedicScene3D } from './AyurvedicScene3D';
import { discountPercent, formatINR } from '../services/storeApi';

interface StudioSectionProps {
  products: Product[];
  onAddToCart: (productId: string) => void;
  onOpenProduct: (product: Product, startIn3D?: boolean) => void;
}

export const StudioSection: React.FC<StudioSectionProps> = ({
  products,
  onAddToCart,
  onOpenProduct,
}) => {
  const [selectedId, setSelectedId] = useState<string>(products[0]?.id || 'aabha-drops');
  const active = products.find((p) => p.id === selectedId) || products[0];

  return (
    <section id="studio-3d" className="section studio-section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Interactive 3D Apothecary</span>
            <h2>Inspect Every Formulation in 360°</h2>
            <p>
              Select any of our {products.length} Ayurvedic packs to rotate the 3D bottle
              or jar, inspect the back-label botanicals, and explore the formulation.
            </p>
          </div>
        </div>

        <div className="studio-layout">
          <div className="studio-canvas-panel">
            <AyurvedicScene3D
              product={active}
              variant="studio"
              height={460}
              defaultOrbit={true}
            />
          </div>

          <div className="studio-detail-panel">
            <div className="studio-selector-wrap">
              <label htmlFor="studio-product-select" className="studio-label">
                Choose a formulation to inspect ({products.length} available)
              </label>
              <div className="studio-pill-rail" role="tablist" aria-label="Select 3D product">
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
                  <Box size={15} aria-hidden="true" /> Key Botanicals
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
                    onClick={() => onOpenProduct(active, true)}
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
