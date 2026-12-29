import React, { useEffect, useRef, useState } from 'react';
import {
  Apple,
  ArrowRight,
  BookOpen,
  Clock,
  Leaf,
  Sprout,
  Sun,
  Tag,
  Users,
  X,
} from 'lucide-react';

import { useTranslation } from '../i18n/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { useThumbAtlas, type ThumbAtlas } from '../data/thumbAtlas';

interface WellnessGuideSectionProps {
  onSelectCategory: (catId: string) => void;
}

const GUIDE_PILLAR_ICONS = [Leaf, Sprout, Apple, Sun, Users];

const GUIDE_TOPIC_MEDIA: Array<{ id: string; thumbKey: keyof ThumbAtlas; cat: string }> = [
  { id: 'heart', thumbKey: 'catHeart', cat: 'Heart Care' },
  { id: 'liver', thumbKey: 'catLiver', cat: 'Liver & Digestion' },
  { id: 'joint', thumbKey: 'catJoint', cat: 'Joint & Bone Care' },
  { id: 'digest', thumbKey: 'catDigestion', cat: 'Liver & Digestion' },
  { id: 'women', thumbKey: 'catWomen', cat: 'Thyroid & Glands' },
  { id: 'men', thumbKey: 'catMen', cat: "Men's Health" },
  { id: 'hair', thumbKey: 'catHair', cat: 'Hair Care' },
  { id: 'skin', thumbKey: 'catSkin', cat: 'Eye & Oral Care' },
];

const ARTICLE_MEDIA: Record<string, { image: string; recommendedCat: string }> = {
  dinacharya: { image: '/images/hero-ayurveda.webp', recommendedCat: 'all' },
  nutrition: { image: '/images/guide-article-nutrition.webp', recommendedCat: 'Liver & Digestion' },
  'mind-wellness': { image: '/images/guide-article-mind.webp', recommendedCat: 'Energy & Mind' },
};

export const WellnessGuideSection: React.FC<WellnessGuideSectionProps> = ({
  onSelectCategory,
}) => {
  const { lang, t } = useTranslation();
  const wg = t.wellnessGuide;
  const thumbs = useThumbAtlas();
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const activeArticle = wg.articles.find((a) => a.id === activeArticleId) ?? null;

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (activeArticleId) {
      if (!dlg.open) dlg.showModal();
    } else if (dlg.open) {
      dlg.close();
    }
  }, [activeArticleId]);

  const jumpToCategory = (catId: string) => {
    setActiveArticleId(null);
    onSelectCategory(catId);
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="botanicals" className="wellness-guide-section">
      {/* 1. Editorial Banner with Books Stack (आयुर्वेद / दिनचर्या / आहार / स्वास्थ्य) */}
      <div className="wg-top-stage">
        <div className="wg-top-bg" aria-hidden="true">
          <ResilientImage
            src="/images/wellness-guide-hero.webp"
            alt=""
            className="wg-top-img"
            loading="lazy"
            decoding="async"
          />
          <div className="wg-top-scrim" />
        </div>

        <div className="container wg-top-inner">
          <div className="wg-copy-col" data-reveal="up">
            <div className="wg-title-row">
              <span className="wg-book-badge" aria-hidden="true">
                <BookOpen size={26} />
              </span>
              <h2>{wg.title}</h2>
            </div>

            <p className="wg-subtitle" lang={lang}>
              {wg.sub1}
              <br />
              {wg.sub2}
            </p>

            <span className="wg-gold-swoosh" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* 2. Floating 5-Pillar Strip */}
      <div className="container wg-body-container">
        <ul className="wg-pillars-bar" data-reveal="up" aria-label={wg.title}>
          {wg.pillars.map((item, idx) => {
            const Icon = GUIDE_PILLAR_ICONS[idx] ?? Leaf;
            return (
              <li key={item.title} className="wg-pillar-item">
                <span className="wg-pillar-ring" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <div>
                  <strong lang={lang}>{item.title}</strong>
                  <span>{item.sub}</span>
                </div>
              </li>
            );
          })}
        </ul>

        {/* 3. Explore by Topics Heading */}
        <div className="wg-topics-head" data-reveal="scale">
          <Leaf size={20} className="wg-head-leaf" aria-hidden="true" />
          <div>
            <h3 lang={lang}>{wg.topicsTitle}</h3>
            <p>{wg.topicsSub}</p>
          </div>
          <Leaf size={20} className="wg-head-leaf wg-head-leaf--flip" aria-hidden="true" />
        </div>

        {/* 4. Visual 8-Topic Tiles Grid */}
        <div className="visual-topics-grid" data-reveal="up" role="group" aria-label={wg.topicsTitle}>
          {GUIDE_TOPIC_MEDIA.map((topic) => {
            const label = wg.topics[topic.id] ?? { title: topic.id, sub: '' };
            return (
              <button
                key={topic.id}
                type="button"
                className="visual-topic-card"
                onClick={() => jumpToCategory(topic.cat)}
              >
                <div className="visual-topic-img">
                  <img
                    src={thumbs[topic.thumbKey]}
                    alt={label.title}
                    width={150}
                    height={120}
                    decoding="async"
                  />
                </div>
                <div className="visual-topic-foot">
                  <div className="visual-topic-labels">
                    <strong lang={lang}>{label.title}</strong>
                    <span>{label.sub}</span>
                  </div>
                  <span className="visual-topic-arrow" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* 5. Featured Articles Shelf */}
        <div className="wg-articles-bar">
          <div className="wg-articles-intro">
            <h3 lang={lang}>{wg.featuredTitle}</h3>
            <p>{wg.featuredSub}</p>
            <button
              type="button"
              className="btn btn-primary btn-sm wg-all-btn"
              onClick={() => setActiveArticleId(wg.articles[0]?.id ?? null)}
            >
              <span lang={lang}>{wg.viewAllBtn}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="wg-articles-list">
            {wg.articles.map((art) => {
              const media = ARTICLE_MEDIA[art.id] ?? ARTICLE_MEDIA.dinacharya;
              return (
                <button
                  key={art.id}
                  type="button"
                  className="wg-article-card"
                  onClick={() => setActiveArticleId(art.id)}
                >
                  <div className="wg-article-thumb">
                    <ResilientImage
                      src={media.image}
                      alt={art.title}
                      width={160}
                      height={120}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="wg-article-body">
                    <strong lang={lang}>{art.title}</strong>
                    <div className="wg-article-meta">
                      <span>
                        <Tag size={12} aria-hidden="true" />
                        {art.tag}
                      </span>
                      <span>
                        <Clock size={12} aria-hidden="true" />
                        {art.readTime}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Article Reader Dialog */}
      <dialog
        ref={dialogRef}
        className="modal-dialog modal-dialog--article"
        aria-labelledby="wg-reader-title"
        onClose={() => setActiveArticleId(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveArticleId(null);
        }}
      >
        {activeArticle && (
          <div className="modal-shell">
            <button
              type="button"
              className="modal-close"
              onClick={() => setActiveArticleId(null)}
              aria-label="Close article"
              autoFocus
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div className="wg-reader-tabs" role="tablist" aria-label={wg.featuredTitle}>
              {wg.articles.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={item.id === activeArticle.id}
                  className={item.id === activeArticle.id ? 'is-active' : ''}
                  onClick={() => setActiveArticleId(item.id)}
                >
                  {item.tag}
                </button>
              ))}
            </div>

            <div className="wg-reader-hero">
              <img
                src={(ARTICLE_MEDIA[activeArticle.id] ?? ARTICLE_MEDIA.dinacharya).image}
                alt={activeArticle.title}
                decoding="async"
              />
              <div>
                <span className="cat-pill">{activeArticle.tag} · {activeArticle.readTime}</span>
                <h3 id="wg-reader-title" lang={lang}>{activeArticle.title}</h3>
                <p lang={lang}>{activeArticle.summary}</p>
              </div>
            </div>

            <ul className="wg-reader-points">
              {activeArticle.points.map((pt) => (
                <li key={pt} lang={lang}>
                  <Leaf size={16} aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="wg-reader-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  jumpToCategory(
                    (ARTICLE_MEDIA[activeArticle.id] ?? ARTICLE_MEDIA.dinacharya).recommendedCat
                  )
                }
              >
                <span lang={lang}>{activeArticle.recLabel}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
