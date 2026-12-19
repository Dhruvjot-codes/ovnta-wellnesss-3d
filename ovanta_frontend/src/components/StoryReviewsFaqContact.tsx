import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Mail,
  MapPin,
  Pause,
  Phone,
  Play,
  Send,
  Star,
} from 'lucide-react';
import { BRAND_CONFIG, FAQS, REVIEWS } from '../data/catalog';
import { storeApi } from '../services/storeApi';

interface StoryReviewsFaqContactProps {
  onToast: (msg: string) => void;
  onOpenBusiness?: (tab: 'dashboard' | 'join' | 'login') => void;
}

export const OffersAndStory: React.FC<StoryReviewsFaqContactProps> = ({
  onToast,
  onOpenBusiness,
}) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyCoupon = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      onToast(`Coupon ${code} copied to clipboard`);
      setTimeout(() => setCopiedCode(null), 2200);
    } catch {
      onToast(`Use code ${code} at checkout`);
    }
  };

  return (
    <>
      <section className="section offers-section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Offers &amp; Privilege Codes</span>
              <h2>Save on Your Wellness Order</h2>
            </div>
          </div>

          <div className="offers-grid">
            <div className="offer-card">
              <span className="offer-val">10% OFF</span>
              <p>Valid sitewide on all Ayurvedic drops, tablets, resins, and combos.</p>
              <div className="offer-code-row">
                <code>OVNTA10</code>
                <button
                  type="button"
                  className="copy-code-btn"
                  onClick={() => copyCoupon('OVNTA10')}
                >
                  {copiedCode === 'OVNTA10' ? (
                    <>
                      <Check size={14} aria-hidden="true" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" /> Copy code
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="offer-card">
              <span className="offer-val">₹50 OFF</span>
              <p>Flat savings on orders of ₹399 and above. Ideal for single-pack orders.</p>
              <div className="offer-code-row">
                <code>WELCOME50</code>
                <button
                  type="button"
                  className="copy-code-btn"
                  onClick={() => copyCoupon('WELCOME50')}
                >
                  {copiedCode === 'WELCOME50' ? (
                    <>
                      <Check size={14} aria-hidden="true" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" /> Copy code
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="offer-card offer-card--accent">
              <span className="offer-val">FREE DELIVERY</span>
              <p>Automatically unlocked across India on cart totals above ₹499.</p>
              <div className="offer-code-row">
                <code>AUTO APPLIED</code>
                <span className="auto-tag">24h Dispatch</span>
              </div>
            </div>
          </div>

          {onOpenBusiness && (
            <div className="business-invite-strip">
              <div className="business-invite-copy">
                <span className="eyebrow">OVNTA Partnership Opportunity</span>
                <h3>Want to Join OVNTA Wellnesss Business?</h3>
                <p>
                  Become an authorized distributor, Ayurvedic retailer, or wellness
                  advisor. Submit your details in our quick query form and our
                  team will reach out within 24 hours.
                </p>
              </div>
              <div className="business-invite-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onOpenBusiness('join')}
                >
                  Join Business →
                </button>
                <button
                  type="button"
                  className="btn btn-cream-outline"
                  onClick={() => onOpenBusiness('dashboard')}
                >
                  Partner Dashboard
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="our-story" className="section story-section">
        <div className="container story-grid">
          <div className="story-panel">
            <span className="eyebrow">Our Heritage · Ludhiana, Punjab</span>
            <h2>Thoughtful Care. Nature se Future tak.</h2>
            <p>
              Born in Kot Mangal Singh, Ludhiana, OVNTA Wellnesss bridges classical
              Ayurvedic wisdom with modern consumer clarity. Every drop bottle, tablet
              jar, and pure Shilajit resin pack lists exact traditional botanicals in
              both English and Hindi—with transparent pricing and zero exaggerated
              claims.
            </p>
            <div className="story-pillars">
              <div className="pillar">
                <strong>01 · Transparent Labels</strong>
                <span>Full botanical compositions printed cleanly in Hindi &amp; English.</span>
              </div>
              <div className="pillar">
                <strong>02 · Small-Batch Focus</strong>
                <span>Prepared and quality-checked in Punjab before dispatch.</span>
              </div>
              <div className="pillar">
                <strong>03 · Direct Human Care</strong>
                <span>Speak directly with our Ludhiana support desk anytime.</span>
              </div>
              <div className="pillar">
                <strong>04 · Nationwide Delivery</strong>
                <span>3–5 day delivery across India with UPI, cards &amp; COD.</span>
              </div>
            </div>
          </div>

          <div className="journey-panel">
            <span className="eyebrow">Simple 4-Step Order</span>
            <h3>From Herbal Discovery to Your Doorstep</h3>
            <ol className="journey-steps">
              <li>
                <span className="step-num">1</span>
                <div>
                  <strong>Explore Herbs &amp; Specialties</strong>
                  <p>Browse by wellness need and review full Hindi &amp; English labels.</p>
                </div>
              </li>
              <li>
                <span className="step-num">2</span>
                <div>
                  <strong>Add &amp; Apply Coupon</strong>
                  <p>Build your bag and unlock free delivery above ₹499 + OVNTA10.</p>
                </div>
              </li>
              <li>
                <span className="step-num">3</span>
                <div>
                  <strong>Flexible Checkout</strong>
                  <p>Choose UPI, Credit/Debit Card, Net Banking, or Cash on Delivery.</p>
                </div>
              </li>
              <li>
                <span className="step-num">4</span>
                <div>
                  <strong>Dispatched in 24 Hours</strong>
                  <p>Tracked dispatch from Ludhiana with 7-day replacement support.</p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>
    </>
  );
};

export const ReviewsSection: React.FC = () => {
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
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Customer Voices</span>
            <h2>Trusted Across Indian Households</h2>
            <p>Sample customer feedback showcasing the OVNTA Wellnesss experience.</p>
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
        <div className="container faq-layout">
          <div className="faq-intro">
            <span className="eyebrow">Support &amp; Clarity</span>
            <h2>Frequently Asked Questions</h2>
            <p>
              Everything about dispatch timelines, Cash on Delivery, returns, and
              Ayurvedic usage guidelines.
            </p>
            <div className="newsletter-box">
              <h3>Get 10% Off Your First Order</h3>
              <p>
                Join our wellness dispatch for seasonal Ayurvedic tips and new launches.
              </p>
              <form className="newsletter-form" onSubmit={handleNewsletter} noValidate>
                <label htmlFor="newsletter-email" className="visually-hidden">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="Enter your email address"
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                />
                <button type="submit" className="btn btn-gold btn-sm">
                  Subscribe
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
        <div className="container contact-grid">
          <div className="contact-info">
            <span className="eyebrow">Get in Touch</span>
            <h2>Speak With Our Ludhiana Care Team</h2>
            <p>
              Have questions about dosage, bulk distribution, or order tracking? Reach
              out directly or send us a message.
            </p>
            <ul className="contact-details">
              <li>
                <Phone size={18} aria-hidden="true" />
                <div>
                  <strong>Customer Care</strong>
                  <a href={BRAND_CONFIG.phoneHref}>{BRAND_CONFIG.phone}</a>
                </div>
              </li>
              <li>
                <Mail size={18} aria-hidden="true" />
                <div>
                  <strong>Email Support</strong>
                  <a href={`mailto:${BRAND_CONFIG.email}`}>{BRAND_CONFIG.email}</a>
                </div>
              </li>
              <li>
                <MapPin size={18} aria-hidden="true" />
                <div>
                  <strong>Headquarters</strong>
                  <span>{BRAND_CONFIG.address}</span>
                </div>
              </li>
            </ul>
          </div>

          <form
            className="contact-form-card"
            onSubmit={handleContactSubmit}
            aria-label="Contact OVNTA Wellnesss"
          >
            <h3>Send a Message</h3>
            <div className="form-grid-2">
              <div className="form-field">
                <label htmlFor="contact-name">
                  Full name <span aria-hidden="true">*</span>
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
                  Phone number <span aria-hidden="true">*</span>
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
                Email address <span aria-hidden="true">*</span>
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
                How can we help? <span aria-hidden="true">*</span>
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
              <span>{submitting ? 'Sending…' : 'Send Inquiry'}</span>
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
            <img
              src="/images/logo-crest.png"
              alt="OVNTA Wellnesss — Nature se Future tak"
              width={185}
              height={165}
              loading="lazy"
            />
            <p className="footer-tagline">
              Thoughtful care. Everyday wellness.
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              <li><a href="#collection">All Formulations</a></li>
              <li><a href="#ayurvedic-craft">Ayurvedic Craft</a></li>
              <li><a href="#botanicals">Botanical Atlas</a></li>
              <li><a href="#our-story">Our Story</a></li>
            </ul>
          </div>

          <div>
            <h4>Customer Care</h4>
            <ul>
              <li><a href="#faqs">FAQs &amp; Delivery</a></li>
              <li><a href="#faqs">7-Day Returns</a></li>
              <li><a href="#contact">Contact Desk</a></li>
              <li><a href="#collection">Combo Packs</a></li>
            </ul>
          </div>

          <div>
            <h4>Ludhiana Office</h4>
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
          <span>© 2026 OVNTA Wellnesss. All rights reserved.</span>
          <span>
            These statements have not been evaluated by FSSAI/AYUSH. Not intended to
            diagnose, treat, cure, or prevent any disease.
          </span>
        </div>
      </footer>
    </>
  );
};
