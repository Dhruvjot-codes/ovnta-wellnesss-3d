import React from 'react';
import {
  ArrowRight,
  Award,
  Droplets,
  FlaskConical,
  Leaf,
  ShieldCheck,
  ShoppingCart,
  Sprout,
  Users,
} from 'lucide-react';
import type { Product } from '../types';
import { BoundaryLeaves } from './BoundaryLeaves';
import { ResilientImage } from './ResilientImage';
import { useTranslation } from '../i18n/LanguageContext';

interface HeroSectionProps {
  products: Product[];
  onOpenProduct: (product: Product) => void;
  onAddToCart: (productId: string) => void;
}

const MEDALLION_ICONS = [Leaf, Sprout, ShieldCheck, FlaskConical, Droplets, Users];
const PILL_ICONS = [Leaf, Award, FlaskConical, ShieldCheck];

export const HeroSection: React.FC<HeroSectionProps> = () => {
  const { lang, t } = useTranslation();

  return (
    <section id="top" className="hero-dropper-stage">
      {/* Exact Reference Dropper Bottle, Falling Drop, Leaves & Golden Contrast */}
      <div className="hero-dropper-bg-layer" aria-hidden="true">
        <ResilientImage
          src="/images/hero-dropper-bg.webp"
          alt=""
          className="hero-dropper-img"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-dropper-scrim" />
        {/* Animated golden shimmer ripple where the droplet falls */}
        <span className="droplet-pulse-ring" />
      </div>

      {/* Opening entrance boundary leaves that glide in on arrival & parallax on scroll */}
      <BoundaryLeaves variant="hero-entry" />

      <div className="container hero-dropper-inner">
        <div className="hero-dropper-grid">
          {/* Left Hero Copy (Centered alignment matching reference) */}
          <div className="hero-dropper-copy">
            <h1 id="main-heading" tabIndex={-1} className="hero-hi-title anim-slide-left" lang={lang}>
              <span>{t.hero.line1}</span>
              <span className="gold-word">{t.hero.gold1}</span>
              <span>
                <em className="gold-word">{t.hero.gold2}</em> {t.hero.endWord}
              </span>
            </h1>

            <div className="leaf-divider anim-fade-up-delay" aria-hidden="true">
              <span className="div-line" />
              <Leaf size={17} />
              <span className="div-line" />
            </div>

            <p className="hero-hi-desc anim-fade-up-delay" lang={lang}>
              {t.hero.desc}
            </p>

            <div className="hero-dropper-ctas anim-fade-up-delay-2">
              <a href="#collection" className="btn btn-primary btn-hero-pill">
                <ShoppingCart size={16} aria-hidden="true" />
                <span>{t.hero.exploreBtn}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="#ayurvedic-craft" className="btn btn-cream-outline">
                <span>{t.hero.learnMoreBtn}</span>
              </a>
            </div>
          </div>

          {/* Center-Right Circular Medallions along Curved Golden Orbit */}
          <div className="hero-orbit-column">
            <div className="orbit-arc-shell">
              <svg
                className="orbit-arc-svg"
                viewBox="0 0 260 622"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="orbitGoldBase" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#b58932" stopOpacity="0.35" />
                    <stop offset="50%" stopColor="#c6a052" stopOpacity="1" />
                    <stop offset="100%" stopColor="#b58932" stopOpacity="0.35" />
                  </linearGradient>
                  <linearGradient id="orbitGoldGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fff7d6" stopOpacity="0" />
                    <stop offset="50%" stopColor="#fff7d6" stopOpacity="1" />
                    <stop offset="100%" stopColor="#c6a052" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M 188 56 C 22 180 22 442 188 566"
                  stroke="url(#orbitGoldBase)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  className="orbit-arc-shimmer"
                  d="M 188 56 C 22 180 22 442 188 566"
                  stroke="url(#orbitGoldGlow)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  pathLength="1000"
                />
              </svg>

              <ul className="orbit-medallions-list" aria-label="Formulation highlights">
                {t.hero.medallions.map((item, idx) => {
                  const Icon = MEDALLION_ICONS[idx % MEDALLION_ICONS.length];
                  return (
                    <li
                      key={item.id}
                      className={`orbit-medallion orbit-medallion--${idx + 1}`}
                    >
                      <span className="medallion-ic" aria-hidden="true">
                        <Icon size={22} strokeWidth={2.2} />
                      </span>
                      <span className="medallion-txt" lang={lang}>
                        {item.lines.map((ln) => (
                          <span key={ln}>{ln}</span>
                        ))}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Floating Ivory & Gold Assurance Bar */}
        <ul className="hero-bottom-pill-bar anim-fade-up-delay-2" aria-label="Core quality standards">
          {t.hero.pills.map((label, idx) => {
            const Icon = PILL_ICONS[idx % PILL_ICONS.length];
            return (
              <li key={label}>
                <span className="trust-pill-ring" aria-hidden="true">
                  <Icon size={17} />
                </span>
                <strong lang={lang}>{label}</strong>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
