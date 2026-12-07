import React from 'react';
import { ArrowUpRight, Sprout } from 'lucide-react';
import type { HerbProfile, Product } from '../types';

interface BotanicalAtlasProps {
  herbs: HerbProfile[];
  products: Product[];
  selectedHerb: string | null;
  onSelectHerb: (herbId: string) => void;
}

export const BotanicalAtlas: React.FC<BotanicalAtlasProps> = ({
  herbs,
  products,
  selectedHerb,
  onSelectHerb,
}) => {
  return (
    <section id="botanicals" className="section botanical-section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Rooted in Classical Ayurveda</span>
            <h2>Botanical Intelligence Atlas</h2>
            <p>
              Tap any signature herb below to highlight matching OVNTA Wellnesss
              formulations in our collection.
            </p>
          </div>
        </div>

        <div className="herbs-grid">
          {herbs.map((herb) => {
            const matchCount = products.filter((p) => p.herbs.includes(herb.id)).length;
            const active = selectedHerb === herb.id;
            return (
              <button
                key={herb.id}
                type="button"
                className={`herb-card ${active ? 'is-selected' : ''}`}
                aria-pressed={active}
                onClick={() => {
                  onSelectHerb(herb.id);
                  const el = document.getElementById('collection');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <div className="herb-top">
                  <span
                    className="herb-emblem"
                    style={{ backgroundColor: herb.accent }}
                    aria-hidden="true"
                  >
                    <Sprout size={18} />
                  </span>
                  <span className="herb-count">{matchCount} packs</span>
                </div>
                <h3>{herb.name}</h3>
                <p className="herb-latin">{herb.sanskrit}</p>
                <p className="herb-benefit">{herb.benefit}</p>
                <p className="herb-desc">{herb.description}</p>
                <span className="herb-link">
                  <span>Filter matching drops</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
