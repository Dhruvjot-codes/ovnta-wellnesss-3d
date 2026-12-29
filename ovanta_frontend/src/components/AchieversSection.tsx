import React, { useEffect, useState } from 'react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import type { AchieverSlide } from '../types';
import { storeApi } from '../services/storeApi';
import { BoundaryLeaves } from './BoundaryLeaves';
import { useTranslation } from '../i18n/LanguageContext';

export const AchieversSection: React.FC = () => {
  const [achievers] = useState<AchieverSlide[]>(() => storeApi.loadAchievers());
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const { lang, t } = useTranslation();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) setAutoPlay(false);
  }, []);

  useEffect(() => {
    if (!autoPlay || achievers.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % achievers.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoPlay, achievers.length]);

  useEffect(() => {
    if (activeIdx >= achievers.length && achievers.length > 0) {
      setActiveIdx(0);
    }
  }, [achievers.length, activeIdx]);

  const current = achievers[activeIdx];

  return (
    <section id="achievers" className="achievers-section" aria-label="OVNTA Achievers Showcase">
      <div className="container">
        <div className="achievers-head" data-reveal="up">
          <div className="achievers-badge-pill">
            <Award size={18} aria-hidden="true" />
            <span lang={lang}>{t.achievers.badge}</span>
          </div>
          <h2 lang={lang}>
            {t.achievers.headingPre}
            <span className="gold-word">{t.achievers.headingHighlight}</span>
          </h2>
          <p lang={lang}>
            {t.achievers.sub}
          </p>
        </div>

        {achievers.length > 0 && current ? (
          <div className="achievers-slider-shell" data-reveal="scale">
            <div className="achievers-stage-card">
              <div className="achievers-track-viewport">
                <div
                  className="achievers-track"
                  style={{ transform: `translate3d(-${activeIdx * 100}%, 0, 0)` }}
                >
                  {achievers.map((slide) => (
                    <article key={slide.id} className="achiever-slide">
                      <div className="achiever-photo-frame">
                        <img src={slide.image} alt={slide.name} loading="lazy" />
                      </div>
                      <div className="achiever-slide-caption">
                        <span className="achiever-rank-pill">
                          <Sparkles size={14} aria-hidden="true" />
                          <span>{slide.title || 'Star Achiever'}</span>
                        </span>
                        <h3>{slide.name}</h3>
                        {slide.city && (
                          <p className="achiever-city">
                            <MapPin size={14} aria-hidden="true" />
                            <span>{slide.city}</span>
                          </p>
                        )}
                        {slide.quote && (
                          <blockquote className="achiever-quote">
                            &ldquo;{slide.quote}&rdquo;
                          </blockquote>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {achievers.length > 1 && (
                <div className="achievers-controls-bar">
                  <div className="achievers-dots" role="tablist" aria-label="Choose achiever slide">
                    {achievers.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeIdx}
                        aria-label={`Show ${item.name}`}
                        className={`achiever-dot ${idx === activeIdx ? 'is-active' : ''}`}
                        onClick={() => setActiveIdx(idx)}
                      />
                    ))}
                  </div>

                  <div className="achievers-nav-btns">
                    <button
                      type="button"
                      className="icon-circle-btn"
                      onClick={() => setAutoPlay((v) => !v)}
                      aria-label={autoPlay ? 'Pause achievers slider' : 'Play achievers slider'}
                    >
                      {autoPlay ? <Pause size={15} /> : <Play size={15} />}
                    </button>
                    <button
                      type="button"
                      className="icon-circle-btn"
                      onClick={() =>
                        setActiveIdx((prev) => (prev - 1 + achievers.length) % achievers.length)
                      }
                      aria-label="Previous achiever"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="icon-circle-btn"
                      onClick={() => setActiveIdx((prev) => (prev + 1) % achievers.length)}
                      aria-label="Next achiever"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {achievers.length > 1 && (
              <div className="achievers-thumb-strip" role="group" aria-label="Achiever thumbnails">
                {achievers.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`achiever-thumb-btn ${idx === activeIdx ? 'is-active' : ''}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <img src={item.image} alt={item.name} loading="lazy" />
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="achievers-empty-card" data-reveal="up">
            <Award size={28} aria-hidden="true" />
            <div>
              <strong lang={lang}>{t.achievers.emptyTitle}</strong>
              <p lang={lang}>{t.achievers.emptyDesc}</p>
            </div>
          </div>
        )}
      </div>

      <BoundaryLeaves variant="brahmi-haldi" />
    </section>
  );
};
