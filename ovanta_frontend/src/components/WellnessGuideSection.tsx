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

interface WellnessGuideSectionProps {
  onSelectCategory: (catId: string) => void;
}

interface GuideArticle {
  id: string;
  image: string;
  title: string;
  tag: string;
  readTime: string;
  summary: string;
  points: string[];
  recommendedCat: string;
  recommendedLabel: string;
}

const GUIDE_PILLARS = [
  { hi: 'स्वास्थ्य जागरूकता', en: '(Health Awareness)', Icon: Leaf },
  { hi: 'आयुर्वेद ज्ञान', en: '(Ayurveda Knowledge)', Icon: Sprout },
  { hi: 'संतुलित आहार', en: '(Balanced Nutrition)', Icon: Apple },
  { hi: 'स्वस्थ जीवनशैली', en: '(Healthy Lifestyle)', Icon: Sun },
  { hi: 'परिवार स्वास्थ्य', en: '(Family Wellness)', Icon: Users },
];

const GUIDE_TOPICS = [
  { id: 'heart', hi: 'हृदय स्वास्थ्य', en: 'Heart Wellness', img: '/images/cat-heart.jpg', cat: 'Heart Care' },
  { id: 'liver', hi: 'लिवर स्वास्थ्य', en: 'Liver Care', img: '/images/cat-liver.jpg', cat: 'Liver & Digestion' },
  { id: 'joint', hi: 'जोड़ों का स्वास्थ्य', en: 'Joint Care', img: '/images/cat-joint.jpg', cat: 'Joint & Bone Care' },
  { id: 'digest', hi: 'पाचन स्वास्थ्य', en: 'Digestive Care', img: '/images/cat-digestion.jpg', cat: 'Liver & Digestion' },
  { id: 'women', hi: 'महिला स्वास्थ्य', en: "Women's Wellness", img: '/images/cat-women.jpg', cat: 'Thyroid & Glands' },
  { id: 'men', hi: 'पुरुष स्वास्थ्य', en: "Men's Wellness", img: '/images/cat-men.jpg', cat: "Men's Health" },
  { id: 'hair', hi: 'बालों की देखभाल', en: 'Hair Care', img: '/images/cat-hair.jpg', cat: 'Hair Care' },
  { id: 'skin', hi: 'त्वचा की देखभाल', en: 'Skin Care', img: '/images/cat-skin.jpg', cat: 'Eye & Oral Care' },
];

const FEATURED_ARTICLES: GuideArticle[] = [
  {
    id: 'dinacharya',
    image: '/images/hero-ayurveda.jpg',
    title: 'आयुर्वेद के अनुसार रोज़ की दिनचर्या कैसी हो?',
    tag: 'आयुर्वेद ज्ञान',
    readTime: '5 मिनट',
    summary:
      'ब्राह्ममुहूर्त में जागने से लेकर गुनगुने पानी, हल्के व्यायाम और हर्बल ड्रॉप्स के नियमित सेवन तक, संतुलित दिनचर्या पूरे दिन ऊर्जा और पाचन को दुरुस्त रखती है।',
    points: [
      'सुबह खाली पेट 1 गिलास गुनगुने पानी के साथ अपने शरीर की आवश्यकता के अनुसार आयुर्वेदिक ड्रॉप्स लें।',
      'दोपहर का भोजन 12 से 1:30 बजे के बीच करें जब जठराग्नि सबसे प्रबल होती है।',
      'शाम को हल्का और सुपाच्य भोजन कर 15 मिनट की सैर अवश्य करें।',
    ],
    recommendedCat: 'all',
    recommendedLabel: 'सभी दैनिक फॉर्मूलेशन देखें',
  },
  {
    id: 'nutrition',
    image: '/images/guide-article-nutrition.jpg',
    title: 'संतुलित आहार से रोग प्रतिरोधक क्षमता कैसे बढ़ाएं?',
    tag: 'पोषण (Nutrition)',
    readTime: '4 मिनट',
    summary:
      'मौसमी फल, भीगे बादाम-अखरोट, हल्दी, तुलसी और गिलोय जैसे प्राकृतिक पोषक तत्व शरीर की स्वाभाविक रोग प्रतिरोधक शक्ति को भीतर से मजबूत करते हैं।',
    points: [
      'आँवला और गिलोय जैसे एंटीऑक्सीडेंट युक्त जड़ी-बूटियों को दैनिक आहार का हिस्सा बनाएं।',
      'प्रोसेस्ड चीनी और अत्यधिक तले हुए भोजन की जगह ताज़े फल और अंकुरित अनाज चुनें।',
      'नियमित पाचन और लिवर डिटॉक्स के लिए पर्याप्त जल और हर्बल सपोर्ट अपनाएं।',
    ],
    recommendedCat: 'Liver & Digestion',
    recommendedLabel: 'लिवर व पाचन देखभाल देखें',
  },
  {
    id: 'mind-wellness',
    image: '/images/guide-article-mind.jpg',
    title: 'तनावमुक्त और सक्रिय जीवन के लिए 5 सरल आदतें',
    tag: 'स्वस्थ जीवनशैली',
    readTime: '6 मिनट',
    summary:
      'रोज़ाना सिर्फ 15 मिनट का प्राणायाम, गहरी साँस और अश्वगंधा-ब्राह्मी जैसी संतुलनकारी जड़ी-बूटियाँ मन को शांत व एकाग्र बनाती हैं।',
    points: [
      'सुबह खुली हवा में 10 मिनट अनुलोम-विलोम और भ्रामरी प्राणायाम करें।',
      'रात को सोने से 45 मिनट पहले स्क्रीन से दूरी बनाएं।',
      'प्राकृतिक शांति और बेहतर नींद के लिए आयुर्वेदिक रसायन जड़ी-बूटियों का सहयोग लें।',
    ],
    recommendedCat: 'Energy & Mind',
    recommendedLabel: 'ऊर्जा व मानसिक स्वास्थ्य देखें',
  },
];

export const WellnessGuideSection: React.FC<WellnessGuideSectionProps> = ({
  onSelectCategory,
}) => {
  const [activeArticle, setActiveArticle] = useState<GuideArticle | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (activeArticle) {
      if (!dlg.open) dlg.showModal();
    } else if (dlg.open) {
      dlg.close();
    }
  }, [activeArticle]);

  const jumpToCategory = (catId: string) => {
    setActiveArticle(null);
    onSelectCategory(catId);
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="botanicals" className="wellness-guide-section">
      {/* 1. Editorial Banner with Books Stack (आयुर्वेद / दिनचर्या / आहार / स्वास्थ्य) */}
      <div className="wg-top-stage">
        <div className="wg-top-bg" aria-hidden="true">
          <img
            src="/images/wellness-guide-hero.jpg"
            alt=""
            className="wg-top-img"
            loading="lazy"
          />
          <div className="wg-top-scrim" />
        </div>

        <div className="container wg-top-inner">
          <div className="wg-copy-col">
            <div className="wg-title-row">
              <span className="wg-book-badge" aria-hidden="true">
                <BookOpen size={26} />
              </span>
              <h2>Wellness Guide</h2>
            </div>

            <p className="wg-subtitle" lang="hi">
              स्वस्थ और संतुलित जीवन के लिए
              <br />
              आपका विश्वसनीय ज्ञान-साथी
            </p>

            <span className="wg-gold-swoosh" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* 2. Floating 5-Pillar Strip */}
      <div className="container wg-body-container">
        <ul className="wg-pillars-bar" aria-label="Wellness Guide Foundations">
          {GUIDE_PILLARS.map((item) => {
            const Icon = item.Icon;
            return (
              <li key={item.hi} className="wg-pillar-item">
                <span className="wg-pillar-ring" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <div>
                  <strong lang="hi">{item.hi}</strong>
                  <span>{item.en}</span>
                </div>
              </li>
            );
          })}
        </ul>

        {/* 3. Explore by Topics Heading */}
        <div className="wg-topics-head">
          <Leaf size={20} className="wg-head-leaf" aria-hidden="true" />
          <div>
            <h3 lang="hi">विषय के अनुसार पढ़ें</h3>
            <p>Explore by Topics</p>
          </div>
          <Leaf size={20} className="wg-head-leaf wg-head-leaf--flip" aria-hidden="true" />
        </div>

        {/* 4. Visual 8-Topic Tiles Grid */}
        <div className="visual-topics-grid" role="group" aria-label="Wellness Guide Topics">
          {GUIDE_TOPICS.map((topic) => (
            <button
              key={topic.id}
              type="button"
              className="visual-topic-card"
              onClick={() => jumpToCategory(topic.cat)}
            >
              <div className="visual-topic-img">
                <img
                  src={topic.img}
                  alt={topic.en}
                  width={150}
                  height={120}
                  loading="lazy"
                />
              </div>
              <div className="visual-topic-foot">
                <div className="visual-topic-labels">
                  <strong lang="hi">{topic.hi}</strong>
                  <span>{topic.en}</span>
                </div>
                <span className="visual-topic-arrow" aria-hidden="true">
                  <ArrowRight size={14} />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* 5. Featured Articles Shelf */}
        <div className="wg-articles-bar">
          <div className="wg-articles-intro">
            <h3 lang="hi">चयनित लेख</h3>
            <p>Featured Articles</p>
            <button
              type="button"
              className="btn btn-primary btn-sm wg-all-btn"
              onClick={() => setActiveArticle(FEATURED_ARTICLES[0])}
            >
              <span lang="hi">सभी लेख देखें</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="wg-articles-list">
            {FEATURED_ARTICLES.map((art) => (
              <button
                key={art.id}
                type="button"
                className="wg-article-card"
                onClick={() => setActiveArticle(art)}
              >
                <div className="wg-article-thumb">
                  <img
                    src={art.image}
                    alt={art.title}
                    width={160}
                    height={120}
                    loading="lazy"
                  />
                </div>
                <div className="wg-article-body">
                  <strong lang="hi">{art.title}</strong>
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
            ))}
          </div>
        </div>
      </div>

      {/* Article Reader Dialog */}
      <dialog
        ref={dialogRef}
        className="modal-dialog modal-dialog--article"
        aria-labelledby="wg-reader-title"
        onClose={() => setActiveArticle(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveArticle(null);
        }}
      >
        {activeArticle && (
          <div className="modal-shell">
            <button
              type="button"
              className="modal-close"
              onClick={() => setActiveArticle(null)}
              aria-label="Close article"
              autoFocus
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div className="wg-reader-tabs" role="tablist" aria-label="Switch Wellness Article">
              {FEATURED_ARTICLES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={item.id === activeArticle.id}
                  className={item.id === activeArticle.id ? 'is-active' : ''}
                  onClick={() => setActiveArticle(item)}
                >
                  {item.tag}
                </button>
              ))}
            </div>

            <div className="wg-reader-hero">
              <img src={activeArticle.image} alt={activeArticle.title} />
              <div>
                <span className="cat-pill">{activeArticle.tag} · {activeArticle.readTime}</span>
                <h3 id="wg-reader-title" lang="hi">{activeArticle.title}</h3>
                <p lang="hi">{activeArticle.summary}</p>
              </div>
            </div>

            <ul className="wg-reader-points">
              {activeArticle.points.map((pt) => (
                <li key={pt} lang="hi">
                  <Leaf size={16} aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="wg-reader-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => jumpToCategory(activeArticle.recommendedCat)}
              >
                <span lang="hi">{activeArticle.recommendedLabel}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
