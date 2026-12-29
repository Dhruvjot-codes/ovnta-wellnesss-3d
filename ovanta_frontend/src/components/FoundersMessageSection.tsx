import React from 'react';
import { Leaf, Sprout, TrendingUp, Users } from 'lucide-react';
import { BoundaryLeaves } from './BoundaryLeaves';
import { ResilientImage } from './ResilientImage';
import { useTranslation } from '../i18n/LanguageContext';

const PURPOSE_ICONS = [Sprout, TrendingUp, Users];

export const FoundersMessageSection: React.FC = () => {
  const { lang, t } = useTranslation();

  return (
    <section id="founders" className="founders-section">
      <div className="founders-backdrop" aria-hidden="true">
        <ResilientImage
          src="/images/about-hero-banner.webp"
          alt=""
          className="founders-backdrop-img"
          loading="lazy"
          decoding="async"
        />
        <div className="founders-backdrop-scrim" />
      </div>

      <div className="container founders-grid">
        {/* LEFT: Real Managing Directors Trio Portrait */}
        <div className="founders-portrait-stage" data-reveal="left">
          <div className="founders-trio-frame">
            <ResilientImage
              src="/images/founders-trio.webp"
              alt="OVNTA Wellnesss Managing Directors — Mr. Bhupinder Singh Malhotra, Mr. Paramjit Singh, and Mr. Gurwinder Singh"
              className="founders-trio-img"
              width={899}
              height={562}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        {/* RIGHT: Formal Founders' Message Editorial Column */}
        <div className="founders-copy-stage" data-reveal="right">
          <div className="founders-title-ribbon">
            <Leaf size={22} className="founders-ribbon-leaf" aria-hidden="true" />
            <div>
              <h2 lang={lang}>{t.founders.title}</h2>
              <p lang={lang}>{t.founders.sub}</p>
            </div>
            <Leaf size={22} className="founders-ribbon-leaf is-flip" aria-hidden="true" />
          </div>

          <blockquote className="founders-quote-lead" lang={lang}>
            {t.founders.quoteLead}
          </blockquote>

          <div className="founders-purpose-block">
            <span className="founders-purpose-pill" lang={lang}>
              {t.founders.purposePill}
            </span>

            <ul className="founders-purpose-list" lang={lang}>
              {t.founders.purposePoints.map((text, idx) => {
                const Icon = PURPOSE_ICONS[idx % PURPOSE_ICONS.length];
                return (
                  <li
                    key={text}
                    className="founders-purpose-item"
                    style={{ '--stagger': `${idx * 100}ms` } as React.CSSProperties}
                  >
                    <span className="founders-purpose-ic" aria-hidden="true">
                      <Icon size={18} strokeWidth={2.2} />
                    </span>
                    <span>{text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <p className="founders-closing-belief" lang={lang}>
            {t.founders.closingBelief}
          </p>

          <div className="founders-vision-brush" data-reveal="scale">
            <span className="vision-brush-tag" lang={lang}>
              {t.founders.visionTag}
            </span>
            <strong lang={lang}>
              {t.founders.visionLine}
            </strong>
          </div>
        </div>
      </div>

      <BoundaryLeaves variant="amla-ashwa" />
    </section>
  );
};
