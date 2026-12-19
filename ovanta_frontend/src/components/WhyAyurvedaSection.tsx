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

interface WhyAyurvedaSectionProps {
  onSelectCategory: (catId: string) => void;
}

const AYURVEDA_PILLARS = [
  { label: 'प्राकृतिक और समग्र दृष्टिकोण', Icon: Leaf },
  { label: 'शरीर के प्राकृतिक संतुलन में सहायक', Icon: Flower2 },
  { label: 'रोग प्रतिरोधक क्षमता को मजबूत करने में सहायक', Icon: ShieldCheck },
  { label: 'दीर्घकालिक स्वस्थ जीवनशैली का समर्थन', Icon: Sun },
  { label: 'रसायनयुक्त केमिकल्स से मुक्त विकल्प', Icon: Sprout },
];

const JOURNEY_STEPS = [
  {
    id: 'raw',
    image: '/images/process-herbs-leaf.jpg',
    alt: 'चयनित ताजी आयुर्वेदिक पत्तियाँ और जड़ी-बूटियाँ',
    line1: 'चयनित',
    line2: 'प्राकृतिक सामग्री',
  },
  {
    id: 'research',
    image: '/images/hero-ayurveda.jpg',
    alt: 'पारंपरिक खलबट्टा, हल्दी और आधुनिक आयुर्वेदिक शोध',
    line1: 'परंपरागत ज्ञान',
    line2: 'और आधुनिक शोध',
  },
  {
    id: 'qc',
    image: '/images/process-qc-lab.jpg',
    alt: 'आयुर्वेदिक प्रयोगशाला में गुणवत्ता और शुद्धता की जाँच',
    line1: 'गुणवत्ता की',
    line2: 'कड़ी जाँच',
  },
  {
    id: 'making',
    image: '/images/process-bottling.jpg',
    alt: 'स्वच्छ और सुरक्षित अंबर ग्लास बॉटलिंग प्रक्रिया',
    line1: 'स्वच्छ और',
    line2: 'सुरक्षित निर्माण',
  },
  {
    id: 'trust',
    image: '/images/process-delivery.jpg',
    alt: 'OVNTA Wellnesss का सुरक्षित पैकेज्ड आयुर्वेदिक पार्सल',
    line1: 'आपके तक',
    line2: 'विश्वास के साथ',
  },
];

const PRODUCT_RANGES = [
  {
    id: 'health',
    title: 'Health Care',
    catTarget: 'all',
    image: '/images/ayurvedic-medicines-herbs.jpg',
    alt: 'Ayurvedic Health Care herbal drops and supplements',
  },
  {
    id: 'skin',
    title: 'Skin Care',
    catTarget: 'Hair Care',
    image: '/images/range-skincare.jpg',
    alt: 'Botanical Skin and Scalp Care essentials',
  },
  {
    id: 'personal',
    title: 'Personal Care',
    catTarget: 'Eye & Oral Care',
    image: '/images/range-personalcare.jpg',
    alt: 'Daily Ayurvedic Personal Care formulations',
  },
  {
    id: 'home',
    title: 'Home Care',
    catTarget: 'Combos',
    image: '/images/range-homecare.jpg',
    alt: 'Clean Herbal Home & Family Care range',
  },
];

export const WhyAyurvedaSection: React.FC<WhyAyurvedaSectionProps> = ({
  onSelectCategory,
}) => {
  const jumpToRange = (catId: string) => {
    onSelectCategory(catId);
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="ayurvedic-craft" className="why-ayurveda-section">
      {/* 1. Top Editorial "Why Ayurveda?" Story Stage */}
      <div className="why-top-stage">
        <div className="why-top-bg" aria-hidden="true">
          <img
            src="/images/why-ayurveda-hero.jpg"
            alt=""
            className="why-top-img"
            loading="lazy"
          />
          <div className="why-top-scrim" />
        </div>

        <div className="container why-top-inner">
          <div className="why-copy-column">
            <div className="why-ribbon-wrap">
              <h2 className="why-emerald-ribbon">Why Ayurveda?</h2>
              <Leaf size={22} className="why-ribbon-leaf" aria-hidden="true" />
            </div>

            <h3 className="why-subheadline" lang="hi">
              हज़ारों वर्षों की परंपरा, आज के जीवन के लिए
            </h3>

            <div className="why-leaf-rule" aria-hidden="true">
              <span className="why-rule-line" />
              <Sprout size={18} />
              <span className="why-rule-line" />
            </div>

            <p className="why-description" lang="hi">
              आयुर्वेद केवल उपचार की एक पद्धति नहीं, बल्कि जीवन को संतुलित और
              स्वस्थ रखने की एक समग्र जीवनशैली है। यह शरीर, मन और जीवनशैली के
              बीच प्राकृतिक संतुलन बनाए रखने पर आधारित है।
            </p>
          </div>
        </div>
      </div>

      {/* 2. Floating 5-Pillar Assurance Strip + Process + Product Range */}
      <div className="container why-body-container">
        <ul className="why-pillars-bar" aria-label="Ayurveda Core Principles">
          {AYURVEDA_PILLARS.map((item) => {
            const Icon = item.Icon;
            return (
              <li key={item.label} className="why-pillar-item">
                <span className="why-pillar-ring" aria-hidden="true">
                  <Icon size={20} strokeWidth={2} />
                </span>
                <span lang="hi">{item.label}</span>
              </li>
            );
          })}
        </ul>

        {/* 3. Process Journey Header */}
        <div className="journey-heading-row">
          <span className="journey-gold-line" aria-hidden="true" />
          <h3 className="journey-emerald-banner" lang="hi">
            प्रकृति से आपके स्वास्थ्य तक
          </h3>
          <span className="journey-gold-line" aria-hidden="true" />
        </div>

        {/* 4. Five-Step Illustrated Journey */}
        <ol className="journey-steps-row" aria-label="From Nature to Your Wellness">
          {JOURNEY_STEPS.map((step, idx) => (
            <React.Fragment key={step.id}>
              <li className="journey-step-card">
                <div className="journey-circle-frame">
                  <img
                    src={step.image}
                    alt={step.alt}
                    width={132}
                    height={132}
                    loading="lazy"
                  />
                </div>
                <strong lang="hi">
                  <span>{step.line1}</span>
                  <span>{step.line2}</span>
                </strong>
              </li>
              {idx < JOURNEY_STEPS.length - 1 && (
                <li className="journey-arrow" aria-hidden="true">
                  <ChevronRight size={24} strokeWidth={2.5} />
                </li>
              )}
            </React.Fragment>
          ))}
        </ol>

        {/* 5. Bottom Interactive "हमारा प्रोडक्ट रेंज" Strip */}
        <div className="product-range-strip">
          <button
            type="button"
            className="range-anchor-btn"
            onClick={() => jumpToRange('all')}
          >
            <span className="range-anchor-text" lang="hi">
              <span>हमारा</span>
              <span>प्रोडक्ट रेंज</span>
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
                  <img
                    src={range.image}
                    alt={range.alt}
                    width={96}
                    height={96}
                    loading="lazy"
                  />
                </div>
                <strong>{range.title}</strong>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
