import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Mail,
  MapPin,
  Pause,
  Phone,
  Play,
  Send,
  Star,
} from 'lucide-react';
import { BRAND_CONFIG, FAQS, REVIEWS } from '../data/catalog';
import { PORTAL_URLS } from '../data/portalConfig';
import { storeApi } from '../services/storeApi';
import { useTranslation } from '../i18n/LanguageContext';
import { AboutUsSection } from './AboutUsSection';
import { FoundersMessageSection } from './FoundersMessageSection';
import { AchieversSection } from './AchieversSection';
import { ResilientImage } from './ResilientImage';

interface StoryReviewsFaqContactProps {
  onToast: (msg: string) => void;
}

export const OffersAndStory: React.FC<StoryReviewsFaqContactProps> = () => {
  return (
    <>
      <AboutUsSection />
      <FoundersMessageSection />
      <AchieversSection />
    </>
  );
};

export const ReviewsSection: React.FC = () => {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) setAutoPlay(false);
  }, []);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % REVIEWS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const visible = [
    REVIEWS[index % REVIEWS.length],
    REVIEWS[(index + 1) % REVIEWS.length],
    REVIEWS[(index + 2) % REVIEWS.length],
  ];

  return (
    <section className="section reviews-section" aria-label="Customer reviews">
      <div className="container" data-reveal="up">
        <div className="section-head">
          <div>
            <span className="eyebrow">{t.reviews.eyebrow}</span>
            <h2>{t.reviews.title}</h2>
            <p>{t.reviews.sub}</p>
          </div>
          <div className="carousel-controls">
            <button
              type="button"
              className="icon-circle-btn"
              onClick={() => setAutoPlay((v) => !v)}
              aria-label={autoPlay ? 'Pause review carousel' : 'Play review carousel'}
            >
              {autoPlay ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <button
              type="button"
              className="icon-circle-btn"
              onClick={() =>
                setIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)
              }
              aria-label="Previous reviews"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="icon-circle-btn"
              onClick={() => setIndex((i) => (i + 1) % REVIEWS.length)}
              aria-label="Next reviews"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="reviews-grid">
          {visible.map((rev) => (
            <article key={rev.id} className="review-card">
              <div className="review-stars" aria-label={`${rev.rating} out of 5 stars`}>
                {Array.from({ length: rev.rating }).map((_, idx) => (
                  <Star key={idx} size={15} fill="currentColor" aria-hidden="true" />
                ))}
              </div>
              <blockquote>“{rev.quote}”</blockquote>
              <div className="review-footer">
                <span className="review-avatar" aria-hidden="true">
                  {rev.author.charAt(0)}
                </span>
                <div>
                  <strong>{rev.author}</strong>
                  <small>
                    {rev.city} · {rev.productName}
                  </small>
                </div>
                {rev.verifiedLabel && (
                  <span className="sample-pill">{rev.verifiedLabel}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const FaqAndContactSection: React.FC<StoryReviewsFaqContactProps> = ({
  onToast,
}) => {
  const { t } = useTranslation();
  const fc = t.faqContact;
  const [contactState, setContactState] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [contactStatus, setContactStatus] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);

  const [newsEmail, setNewsEmail] = useState('');
  const [newsStatus, setNewsStatus] = useState('');

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }
    setSubmitting(true);
    const res = await storeApi.submitContactInquiry(contactState);
    setSubmitting(false);
    if (res.ok) {
      setContactStatus(
        `Thank you! Inquiry #${res.ticketId} recorded. Our Ludhiana team will reach out shortly.`
      );
      setContactState({ name: '', email: '', phone: '', message: '' });
      onToast('Inquiry received by OVNTA Care');
    }
  };

  const handleNewsletter = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    await storeApi.subscribeNewsletter(newsEmail);
    setNewsStatus('Subscribed! Use code OVNTA10 at checkout for 10% off.');
    setNewsEmail('');
    onToast('Subscribed! Code OVNTA10 unlocked');
  };

  return (
    <>
      <section id="faqs" className="section faq-section">
        <div className="container faq-layout" data-reveal="up">
          <div className="faq-intro">
            <span className="eyebrow">{fc.faqEyebrow}</span>
            <h2>{fc.faqTitle}</h2>
            <p>{fc.faqDesc}</p>
            <div className="newsletter-box">
              <h3>{fc.newsTitle}</h3>
              <p>{fc.newsDesc}</p>
              <form className="newsletter-form" onSubmit={handleNewsletter} noValidate>
                <label htmlFor="newsletter-email" className="visually-hidden">
                  {fc.email}
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder={fc.newsPlaceholder}
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                />
                <button type="submit" className="btn btn-gold btn-sm">
                  {fc.subscribeBtn}
                </button>
              </form>
              {newsStatus && (
                <p className="status-msg" role="status" aria-live="polite">
                  {newsStatus}
                </p>
              )}
            </div>
          </div>

          <div className="faq-list" aria-label="Frequently asked questions list">
            {FAQS.map((item) => (
              <details key={item.id} className="faq-item" name="ovnta-faq">
                <summary>{item.question}</summary>
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="container contact-grid" data-reveal="up">
          <div className="contact-info">
            <span className="eyebrow">{fc.contactEyebrow}</span>
            <h2>{fc.contactTitle}</h2>
            <p>{fc.contactDesc}</p>
            <ul className="contact-details">
              <li>
                <Phone size={18} aria-hidden="true" />
                <div>
                  <strong>{fc.customerCare}</strong>
                  <a href={BRAND_CONFIG.phoneHref}>{BRAND_CONFIG.phone}</a>
                </div>
              </li>
              <li>
                <Mail size={18} aria-hidden="true" />
                <div>
                  <strong>{fc.emailSupport}</strong>
                  <a href={`mailto:${BRAND_CONFIG.email}`}>{BRAND_CONFIG.email}</a>
                </div>
              </li>
              <li>
                <MapPin size={18} aria-hidden="true" />
                <div>
                  <strong>{fc.hq}</strong>
                  <span>{BRAND_CONFIG.address}</span>
                </div>
              </li>
            </ul>
          </div>

          <form
            className="contact-form-card"
            onSubmit={handleContactSubmit}
            aria-label={fc.contactTitle}
          >
            <h3>{fc.sendMessage}</h3>
            <div className="form-grid-2">
              <div className="form-field">
                <label htmlFor="contact-name">
                  {fc.fullName} <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={contactState.name}
                  onChange={(e) =>
                    setContactState((s) => ({ ...s, name: e.target.value }))
                  }
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-phone">
                  {fc.phone} <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  required
                  autoComplete="tel"
                  value={contactState.phone}
                  onChange={(e) =>
                    setContactState((s) => ({ ...s, phone: e.target.value }))
                  }
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">
                {fc.email} <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                value={contactState.email}
                onChange={(e) =>
                  setContactState((s) => ({ ...s, email: e.target.value }))
                }
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-msg">
                {fc.howHelp} <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-msg"
                name="message"
                rows={4}
                required
                value={contactState.message}
                onChange={(e) =>
                  setContactState((s) => ({ ...s, message: e.target.value }))
                }
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <Send size={16} aria-hidden="true" />
              <span>{submitting ? fc.sending : fc.sendInquiry}</span>
            </button>

            {contactStatus && (
              <p className="status-msg" role="status" aria-live="polite">
                {contactStatus}
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <ResilientImage
              src="/images/logo-crest.webp"
              alt="OVNTA Wellnesss — Nature se Future tak"
              width={185}
              height={165}
              loading="lazy"
              decoding="async"
            />
            <p className="footer-tagline">{fc.footerTagline}</p>
          </div>

          <div>
            <h4>{fc.exploreCol}</h4>
            <ul>
              <li><a href="#collection">{t.nav.products}</a></li>
              <li><a href="#ayurvedic-craft">{t.whyAyurveda.ribbon}</a></li>
              <li><a href="#botanicals">{t.nav.guide}</a></li>
              <li><a href="#our-story">{t.nav.about}</a></li>
            </ul>
          </div>

          <div>
            <h4>{fc.careCol}</h4>
            <ul>
              <li><a href={PORTAL_URLS.login}>{t.nav.login}</a></li>
              <li><a href={PORTAL_URLS.register}>{t.nav.register}</a></li>
              <li><a href="#faqs">{fc.faqTitle}</a></li>
              <li><a href="#achievers">{t.nav.achievers}</a></li>
              <li><a href="#contact">{t.nav.contact}</a></li>
            </ul>
          </div>

          <div>
            <h4>{fc.officeCol}</h4>
            <p>
              <a href={`mailto:${BRAND_CONFIG.email}`}>{BRAND_CONFIG.email}</a>
            </p>
            <p>
              <a href={BRAND_CONFIG.phoneHref}>{BRAND_CONFIG.phone}</a>
            </p>
            <p>{BRAND_CONFIG.address}</p>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>{fc.rights}</span>
          <span>{fc.disclaimer}</span>
        </div>
      </footer>
    </>
  );
};
