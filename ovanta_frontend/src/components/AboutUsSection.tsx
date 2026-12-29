import React from 'react';
import {
  Eye,
  Leaf,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { BoundaryLeaves } from './BoundaryLeaves';
import { ResilientImage } from './ResilientImage';
import { useTranslation } from '../i18n/LanguageContext';

const MEANING_ICONS = [Target, Zap, Leaf, TrendingUp, Sparkles];

export const AboutUsSection: React.FC = () => {
  const { lang, t } = useTranslation();

  return (
    <section id="our-story" className="about-ovnta-section">
      {/* 1. Top Sunlit Botanical Valley Banner */}
      <div className="about-hero-band">
        <div className="about-hero-bg" aria-hidden="true">
          <ResilientImage
            src="/images/about-hero-banner.webp"
            alt=""
            className="about-hero-img"
            loading="lazy"
            decoding="async"
          />
          <div className="about-hero-scrim" />
        </div>

        <div className="container about-hero-inner">
          <div className="about-hero-heading-group">
            <h2 className="about-display-title" lang={lang}>
              <span>{t.aboutUs.title}</span>
              <Leaf size={30} className="about-title-leaf" aria-hidden="true" />
            </h2>
            <p className="about-hindi-kicker" lang={lang}>
              {t.aboutUs.kicker1} <span aria-hidden="true">•</span> {t.aboutUs.kicker2}{' '}
              <span aria-hidden="true">•</span> {t.aboutUs.kicker3}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Seamless Main Editorial Grid: Left Vertical Animated OVNTA Meaning + Right 3 Balanced Cards */}
      <div className="about-stage-body">
        <div className="container about-stage-grid">
          {/* LEFT: OVNTA Wellnesss Identity + Animated Vertical O-V-N-T-A Meanings */}
          <article className="about-identity-card" data-reveal="left">
            <div className="about-identity-head">
              <h3>
                {t.aboutUs.brandName}<sup className="about-tm-sup">TM</sup> Wellnesss
              </h3>
              <p className="about-tagline-ribbon">{t.aboutUs.tagline}</p>
              <span className="about-meaning-pill" lang={lang}>
                {t.aboutUs.meaningPill}
              </span>
            </div>

            <ol
              className="ovnta-vertical-list"
              aria-label="OVNTA Name Meaning — Opportunity, Vitality, Nature, Transformation, Abundance"
            >
              {t.aboutUs.meanings.map((item, idx) => {
                const Icon = MEANING_ICONS[idx % MEANING_ICONS.length];
                return (
                  <li
                    key={item.letter}
                    className={`ovnta-v-item ovnta-v-item--${idx + 1}`}
                    style={{ '--stagger': `${idx * 110}ms` } as React.CSSProperties}
                  >
                    <div className="ovnta-v-badge" aria-hidden="true">
                      <span className="ovnta-letter-orb">{item.letter}</span>
                      <span className="ovnta-sub-ic">
                        <Icon size={15} strokeWidth={2.2} />
                      </span>
                    </div>
                    <div className="ovnta-v-copy">
                      <div className="ovnta-v-title-row">
                        <strong>{item.title}</strong>
                        <span lang={lang}>({item.sub})</span>
                      </div>
                      <p lang={lang}>{item.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </article>

          {/* RIGHT: 3 Space-Balanced Cards (Our Journey + Vision + Mission) */}
          <div className="about-three-cards-col">
            {/* CARD 1: Dark Emerald Journey Banner (Since 2021) */}
            <article className="about-journey-card">
              <div className="about-journey-bg" aria-hidden="true">
                <ResilientImage
                  src="/images/about-journey-sunrise.webp"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <div className="about-journey-scrim" />
              </div>

              <div className="about-journey-content">
                <div className="about-since-wreath" aria-label="Established Since 2021">
                  <svg viewBox="0 0 120 120" className="wreath-svg" aria-hidden="true">
                    <defs>
                      <linearGradient id="wreathGold" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#fff2b5" />
                        <stop offset="50%" stopColor="#d9a637" />
                        <stop offset="100%" stopColor="#946210" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="rgba(7, 31, 18, 0.72)"
                      stroke="url(#wreathGold)"
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                    />
                    <path
                      d="M28,88 C12,64 16,32 42,18 M92,88 C108,64 104,32 78,18"
                      fill="none"
                      stroke="url(#wreathGold)"
                      strokeWidth="3.4"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="wreath-text">
                    <span>{t.aboutUs.sinceLabel}</span>
                    <strong>2021</strong>
                  </div>
                </div>

                <div className="about-journey-copy">
                  <h3 lang={lang}>{t.aboutUs.journeyTitle}</h3>
                  <p className="about-journey-sub" lang={lang}>
                    {t.aboutUs.journeySub}
                  </p>
                  <p className="about-journey-desc" lang={lang}>
                    {t.aboutUs.journeyDesc}
                  </p>
                </div>
              </div>
            </article>

            {/* CARDS 2 & 3: Balanced Vision & Mission Pair */}
            <div className="about-vm-grid">
              {/* CARD 2: Our Vision (Full Card) */}
              <article className="about-vision-card">
                <div className="about-vm-head">
                  <span className="about-vm-ring" aria-hidden="true">
                    <Eye size={22} strokeWidth={2.2} />
                  </span>
                  <div>
                    <h3 lang={lang}>{t.aboutUs.visionTitle}</h3>
                    <small>{t.aboutUs.visionSub}</small>
                  </div>
                </div>

                <div className="about-vision-body">
                  <p className="about-vision-desc" lang={lang}>
                    {t.aboutUs.visionDesc}
                  </p>
                </div>

                <div className="about-vision-signoff">
                  <Leaf size={16} aria-hidden="true" />
                  <span>{t.aboutUs.visionSignoff}</span>
                </div>
              </article>

              {/* CARD 3: Our Mission */}
              <article className="about-mission-card">
                <div className="about-mission-copy">
                  <div className="about-vm-head">
                    <span className="about-vm-ring about-vm-ring--emerald" aria-hidden="true">
                      <Target size={22} strokeWidth={2.2} />
                    </span>
                    <div>
                      <h3 lang={lang}>{t.aboutUs.missionTitle}</h3>
                      <small>{t.aboutUs.missionSub}</small>
                    </div>
                  </div>

                  <ul className="about-mission-list" lang={lang}>
                    {t.aboutUs.missionPoints.map((pt) => (
                      <li key={pt}>
                        <span>✓</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="about-mission-photo" aria-hidden="true">
                  <ResilientImage
                    src="/images/about-mission-family.webp"
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>

      {/* Organic Botanical Leaves Transition into Founders' Message (No Green Divider Bar) */}
      <BoundaryLeaves variant="neem-tulsi" />
    </section>
  );
};
