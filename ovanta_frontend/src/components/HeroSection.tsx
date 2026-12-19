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

interface HeroSectionProps {
  products: Product[];
  onOpenProduct: (product: Product) => void;
  onAddToCart: (productId: string) => void;
}

const ORBIT_MEDALLIONS = [
  {
    id: 'plant',
    lines: ['प्राकृतिक', '(Plant Based)', 'फॉर्मूला'],
    Icon: Leaf,
  },
  {
    id: 'herbs',
    lines: ['चुनी हुई', 'आयुर्वेदिक', 'जड़ी-बूटियाँ'],
    Icon: Sprout,
  },
  {
    id: 'quality',
    lines: ['गुणवत्ता', 'मानकों के अनुसार', 'निर्माण'],
    Icon: ShieldCheck,
  },
  {
    id: 'pure',
    lines: ['शुद्ध, सुरक्षित', 'और प्रभावी', 'संयोजन'],
    Icon: FlaskConical,
  },
  {
    id: 'absorb',
    lines: ['उत्तम', 'अवशोषण', '(Better', 'Absorption)'],
    Icon: Droplets,
  },
  {
    id: 'family',
    lines: ['पूरे परिवार', 'के लिए', 'उपयुक्त'],
    Icon: Users,
  },
];

const HERO_TRUST_PILLS = [
  { label: 'प्राकृतिक सामग्री', Icon: Leaf },
  { label: 'गुणवत्ता की जाँच', Icon: Award },
  { label: 'वैज्ञानिक प्रक्रिया', Icon: FlaskConical },
  { label: 'विश्वसनीय और सुरक्षित', Icon: ShieldCheck },
];

export const HeroSection: React.FC<HeroSectionProps> = () => {
  return (
    <section id="top" className="hero-dropper-stage">
      {/* Exact Reference Dropper Bottle, Falling Drop, Leaves & Golden Contrast */}
      <div className="hero-dropper-bg-layer" aria-hidden="true">
        <img
          src="/images/hero-dropper-bg.jpg"
          alt=""
          className="hero-dropper-img"
          fetchPriority="high"
        />
        <div className="hero-dropper-scrim" />
        {/* Animated golden shimmer ripple where the droplet falls */}
        <span className="droplet-pulse-ring" />
      </div>

      <div className="container hero-dropper-inner">
        <div className="hero-dropper-grid">
          {/* Left Hero Copy (Centered alignment matching reference) */}
          <div className="hero-dropper-copy">
            <h1 id="main-heading" tabIndex={-1} className="hero-hi-title anim-slide-left" lang="hi">
              <span>हर Drop में</span>
              <span className="gold-word">प्रकृति की शक्ति,</span>
              <span>
                <em className="gold-word">गुणवत्ता</em> का विश्वास
              </span>
            </h1>

            <div className="leaf-divider anim-fade-up-delay" aria-hidden="true">
              <span className="div-line" />
              <Leaf size={17} />
              <span className="div-line" />
            </div>

            <p className="hero-hi-desc anim-fade-up-delay" lang="hi">
              OVNTA Wellnesss के प्रत्येक Drop में चुनी हुई प्राकृतिक जड़ी-बूटियाँ,
              आयुर्वेदिक गुणवत्ता मानकों के साथ, आपके और आपके परिवार के समग्र
              स्वास्थ्य का सहयोग करती है।
            </p>

            <div className="hero-dropper-ctas anim-fade-up-delay-2">
              <a href="#collection" className="btn btn-primary btn-hero-pill">
                <ShoppingCart size={16} aria-hidden="true" />
                <span>Explore Products</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="#ayurvedic-craft" className="btn btn-cream-outline">
                <span>Learn More</span>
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
                {ORBIT_MEDALLIONS.map((item, idx) => {
                  const Icon = item.Icon;
                  return (
                    <li
                      key={item.id}
                      className={`orbit-medallion orbit-medallion--${idx + 1}`}
                    >
                      <span className="medallion-ic" aria-hidden="true">
                        <Icon size={19} strokeWidth={2.2} />
                      </span>
                      <span className="medallion-txt" lang="hi">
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
          {HERO_TRUST_PILLS.map((pill) => {
            const Icon = pill.Icon;
            return (
              <li key={pill.label}>
                <span className="trust-pill-ring" aria-hidden="true">
                  <Icon size={17} />
                </span>
                <strong lang="hi">{pill.label}</strong>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
