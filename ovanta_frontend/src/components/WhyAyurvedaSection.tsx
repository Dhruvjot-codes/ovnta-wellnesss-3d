import React from 'react';
import {
  ChevronsRight,
  ChevronRight,
  Flower2,
  Leaf,
  ShieldCheck,
  Sprout,
  Sun,
} from 'lucide-react';
import { useTranslation } from '../i18n/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { useThumbAtlas, type ThumbAtlas } from '../data/thumbAtlas';

interface WhyAyurvedaSectionProps {
  onSelectCategory: (catId: string) => void;
}

const PILLAR_ICONS = [Leaf, Flower2, ShieldCheck, Sun, Sprout];

const JOURNEY_IMAGES: Record<string, { image?: string; thumbKey?: keyof ThumbAtlas; alt: string }> = {
  raw: { thumbKey: 'processHerbsLeaf', alt: 'Fresh Ayurvedic herbs' },
  research: { image: '/images/hero-ayurveda.webp', alt: 'Ayurvedic craft and modern care' },
  qc: { thumbKey: 'processQcLab', alt: 'Batch purity testing' },
  making: { thumbKey: 'processBottling', alt: 'Clean glass bottling' },
  trust: { thumbKey: 'processDelivery', alt: 'OVNTA Wellnesss parcel delivery' },
};

const PRODUCT_RANGES: Array<{
  id: 'health' | 'skin' | 'personal' | 'home';
  catTarget: string;
  image?: string;
  thumbKey?: keyof ThumbAtlas;
  alt: string;
}> = [
  { id: 'health', catTarget: 'all', image: '/images/ayurvedic-medicines-herbs.webp', alt: 'Ayurvedic Health Care' },
  { id: 'skin', catTarget: 'Hair Care', thumbKey: 'rangeSkincare', alt: 'Skin and Hair Care' },
  { id: 'personal', catTarget: 'Eye & Oral Care', thumbKey: 'rangePersonalcare', alt: 'Personal Care' },
  { id: 'home', catTarget: 'Combos', thumbKey: 'rangeHomecare', alt: 'Home & Family Care' },
];

export const WhyAyurvedaSection: React.FC<WhyAyurvedaSectionProps> = ({
  onSelectCategory,
}) => {
  const { lang, t } = useTranslation();
  const thumbs = useThumbAtlas();

  const jumpToRange = (catId: string) => {
    onSelectCategory(catId);
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="ayurvedic-craft" className="why-ayurveda-section">
      {/* 1. Top Editorial "Why Ayurveda?" Story Stage */}
      <div className="why-top-stage">
        <div className="why-top-bg" aria-hidden="true">
          <ResilientImage
            src="/images/why-ayurveda-hero.webp"
            alt=""
            className="why-top-img"
            loading="lazy"
            decoding="async"
          />
          <div className="why-top-scrim" />
        </div>

        <div className="container why-top-inner">
          <div className="why-copy-column" data-reveal="up">
            <div className="why-ribbon-wrap">
              <h2 className="why-emerald-ribbon" lang={lang}>{t.whyAyurveda.ribbon}</h2>
              <Leaf size={22} className="why-ribbon-leaf" aria-hidden="true" />
            </div>

            <h3 className="why-subheadline" lang={lang}>
              {t.whyAyurveda.subheadline}
            </h3>

            <div className="why-leaf-rule" aria-hidden="true">
              <span className="why-rule-line" />
              <Sprout size={18} />
              <span className="why-rule-line" />
            </div>

            <p className="why-description" lang={lang}>
              {t.whyAyurveda.description}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Floating 5-Pillar Assurance Strip + Process + Product Range */}
      <div className="container why-body-container">
        <ul className="why-pillars-bar" data-reveal="up" aria-label="Ayurveda Core Principles">
          {t.whyAyurveda.pillars.map((label, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <li key={label} className="why-pillar-item">
                <span className="why-pillar-ring" aria-hidden="true">
                  <Icon size={20} strokeWidth={2} />
                </span>
                <span lang={lang}>{label}</span>
              </li>
            );
          })}
        </ul>

        {/* 3. Process Journey Header */}
        <div className="journey-heading-row" data-reveal="scale">
          <span className="journey-gold-line" aria-hidden="true" />
          <h3 className="journey-emerald-banner" lang={lang}>
            {t.whyAyurveda.journeyHeading}
          </h3>
          <span className="journey-gold-line" aria-hidden="true" />
        </div>

        {/* 4. Five-Step Illustrated Journey */}
        <ol className="journey-steps-row" data-reveal="up" aria-label="From Nature to Your Wellness">
          {t.whyAyurveda.journeySteps.map((step, idx) => {
            const media = JOURNEY_IMAGES[step.id] || JOURNEY_IMAGES.raw;
            return (
              <React.Fragment key={step.id}>
                <li className="journey-step-card">
                  <div className="journey-circle-frame">
                    {media.thumbKey ? (
                      <img
                        src={thumbs[media.thumbKey]}
                        alt={media.alt}
                        width={132}
                        height={132}
                        decoding="async"
                      />
                    ) : (
                      <ResilientImage
                        src={media.image!}
                        alt={media.alt}
                        width={132}
                        height={132}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </div>
                  <strong lang={lang}>
                    <span>{step.line1}</span>
                    <span>{step.line2}</span>
                  </strong>
                </li>
                {idx < t.whyAyurveda.journeySteps.length - 1 && (
                  <li className="journey-arrow" aria-hidden="true">
                    <ChevronRight size={24} strokeWidth={2.5} />
                  </li>
                )}
              </React.Fragment>
            );
          })}
        </ol>

        {/* 5. Bottom Interactive Range Strip */}
        <div className="product-range-strip" data-reveal="up">
          <button
            type="button"
            className="range-anchor-btn"
            onClick={() => jumpToRange('all')}
          >
            <span className="range-anchor-text" lang={lang}>
              <span>{t.whyAyurveda.allBtnLine1}</span>
              <span>{t.whyAyurveda.allBtnLine2}</span>
            </span>
            <ChevronsRight size={22} aria-hidden="true" />
          </button>

          <div className="range-cards-grid" role="group" aria-label="Product categories">
            {PRODUCT_RANGES.map((range) => (
              <button
                key={range.id}
                type="button"
                className="range-cat-card"
                onClick={() => jumpToRange(range.catTarget)}
              >
                <div className="range-thumb">
                  {range.thumbKey ? (
                    <img
                      src={thumbs[range.thumbKey]}
                      alt={range.alt}
                      width={96}
                      height={96}
                      decoding="async"
                    />
                  ) : (
                    <ResilientImage
                      src={range.image!}
                      alt={range.alt}
                      width={96}
                      height={96}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </div>
                <strong>{t.whyAyurveda.ranges[range.id]}</strong>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
