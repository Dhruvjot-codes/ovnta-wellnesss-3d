import React, { useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  LogIn,
  LogOut,
  PhoneCall,
  Send,
  ShieldCheck,
  TrendingUp,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { BRAND_CONFIG } from '../data/catalog';
import { storeApi } from '../services/storeApi';
import type { BusinessQueryRecord, PartnerSession } from '../types';

export type BusinessModalTab = 'dashboard' | 'join' | 'login';

interface BusinessPortalModalProps {
  open: boolean;
  initialTab: BusinessModalTab;
  onClose: () => void;
  onToast: (msg: string) => void;
}

const PARTNER_ROLES = [
  'Distributor / Stockist',
  'Ayurvedic Retailer / Clinic',
  'Wellness Advisor',
  'Regional Reseller',
];

export const BusinessPortalModal: React.FC<BusinessPortalModalProps> = ({
  open,
  initialTab,
  onClose,
  onToast,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState<BusinessModalTab>(initialTab);
  const [partner, setPartner] = useState<PartnerSession | null>(() =>
    storeApi.loadPartnerSession()
  );
  const [queries, setQueries] = useState<BusinessQueryRecord[]>(() =>
    storeApi.loadBusinessQueries()
  );

  // Join Query form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [partnerType, setPartnerType] = useState(PARTNER_ROLES[0]);
  const [message, setMessage] = useState('');
  const [queryError, setQueryError] = useState('');
  const [submittingQuery, setSubmittingQuery] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<BusinessQueryRecord | null>(null);

  // Partner Login form state
  const [loginIdentity, setLoginIdentity] = useState('');
  const [loginPin, setLoginPin] = useState('');
  const [loginError, setLoginError] = useState('');
  const [copiedRef, setCopiedRef] = useState(false);

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setQueryError('');
      setLoginError('');
    }
  }, [open, initialTab]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      dlg.showModal();
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open]);

  const handleJoinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setQueryError('');
    const cleanPhone = phone.replace(/\D/g, '');
    if (!fullName.trim()) {
      setQueryError('Please enter your full name.');
      return;
    }
    if (cleanPhone.length < 10) {
      setQueryError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!email.includes('@')) {
      setQueryError('Please enter a valid email address.');
      return;
    }
    if (!city.trim()) {
      setQueryError('Please enter your city & state.');
      return;
    }

    setSubmittingQuery(true);
    try {
      const record = await storeApi.submitBusinessQuery({
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        city: city.trim(),
        partnerType,
        message: message.trim(),
      });
      setSubmittedRecord(record);
      setQueries(storeApi.loadBusinessQueries());
      onToast(`Business query ${record.queryId} submitted!`);
      setFullName('');
      setPhone('');
      setEmail('');
      setCity('');
      setMessage('');
    } finally {
      setSubmittingQuery(false);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const identity = loginIdentity.trim();
    if (!identity) {
      setLoginError('Enter your Partner ID or registered email.');
      return;
    }
    if (loginPin.trim().length < 4) {
      setLoginError('Enter your 4+ character partner PIN or passcode.');
      return;
    }

    // Match against submitted query or sign into preview partner workspace
    const matchedQuery = queries.find(
      (q) =>
        q.email.toLowerCase() === identity.toLowerCase() ||
        q.queryId.toLowerCase() === identity.toLowerCase()
    );

    const session: PartnerSession = matchedQuery
      ? {
          partnerId: matchedQuery.queryId,
          fullName: matchedQuery.fullName,
          email: matchedQuery.email,
          city: matchedQuery.city,
          tier: matchedQuery.partnerType,
        }
      : {
          partnerId: identity.toUpperCase().startsWith('OVN-')
            ? identity.toUpperCase()
            : 'OVN-PRT-2026',
          fullName: identity.includes('@') ? identity.split('@')[0] : 'OVNTA Partner',
          email: identity.includes('@') ? identity : 'partner@ovntawellness.com',
          city: 'Ludhiana, Punjab',
          tier: 'Emerald Business Associate',
          isDemo: true,
        };

    storeApi.savePartnerSession(session);
    setPartner(session);
    setTab('dashboard');
    setLoginPin('');
    onToast(`Signed in to Business Dashboard (${session.partnerId})`);
  };

  const enterDemoDashboard = () => {
    const demo: PartnerSession = {
      partnerId: 'OVN-PRT-DEMO',
      fullName: 'Sample Wellness Partner',
      email: 'partner.demo@ovntawellness.com',
      city: 'Ludhiana, Punjab',
      tier: 'Emerald Business Associate',
      isDemo: true,
    };
    storeApi.savePartnerSession(demo);
    setPartner(demo);
    setTab('dashboard');
  };

  const handleLogout = () => {
    storeApi.clearPartnerSession();
    setPartner(null);
    onToast('Signed out from Business Dashboard');
  };

  const copyPartnerCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedRef(true);
      onToast(`Referral ID ${code} copied`);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      onToast(`Partner ID: ${code}`);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog modal-dialog--portal"
      aria-labelledby="business-modal-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="modal-shell">
        <div className="modal-topbar">
          <div className="modal-breadcrumb">
            <Briefcase size={16} aria-hidden="true" />
            <span>OVNTA Business Partner Hub</span>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close Business Portal"
            autoFocus
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <h1 id="business-modal-title" className="aux-title">
          OVNTA Business Partnership &amp; Dashboard
        </h1>

        <div className="portal-tabs" role="tablist" aria-label="Business sections">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'dashboard'}
            className={tab === 'dashboard' ? 'is-active' : ''}
            onClick={() => setTab('dashboard')}
          >
            <TrendingUp size={15} aria-hidden="true" />
            <span>Business Dashboard</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'join'}
            className={tab === 'join' ? 'is-active' : ''}
            onClick={() => {
              setTab('join');
              setSubmittedRecord(null);
            }}
          >
            <UserPlus size={15} aria-hidden="true" />
            <span>Join Business</span>
          </button>
          {!partner && (
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'login'}
              className={tab === 'login' ? 'is-active' : ''}
              onClick={() => setTab('login')}
            >
              <LogIn size={15} aria-hidden="true" />
              <span>Partner Login</span>
            </button>
          )}
        </div>

        {/* 1. BUSINESS DASHBOARD TAB */}
        {tab === 'dashboard' && !partner && (
          <div className="portal-guest-box">
            <div className="portal-guest-badge">
              <ShieldCheck size={20} aria-hidden="true" />
              <span>No Business Account Connected Yet</span>
            </div>
            <h2>Start Your Ayurvedic Business With OVNTA Wellnesss</h2>
            <p>
              Do not have an OVNTA Business Partner account yet? Submit your
              contact &amp; city details through our <strong>Join Business</strong> query
              form—our Ludhiana team will connect with you shortly to verify
              your territory and activate your Partner ID. Already registered? Sign
              in below to open your Partner Dashboard.
            </p>

            <div className="portal-guest-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setSubmittedRecord(null);
                  setTab('join');
                }}
              >
                <UserPlus size={16} aria-hidden="true" />
                <span>Join Business (Submit Query)</span>
              </button>
              <button
                type="button"
                className="btn btn-cream-outline"
                onClick={() => setTab('login')}
              >
                <LogIn size={16} aria-hidden="true" />
                <span>Login to Partner Account</span>
              </button>
            </div>

            {queries.length > 0 && (
              <div className="portal-submitted-list">
                <h3>Your Submitted Business Queries ({queries.length})</h3>
                <ul>
                  {queries.slice(0, 3).map((q) => (
                    <li key={q.queryId}>
                      <div>
                        <strong>{q.queryId} · {q.partnerType}</strong>
                        <small>{q.fullName} · {q.city} · {q.phone}</small>
                      </div>
                      <span className="status-chip">{q.status}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {tab === 'dashboard' && partner && (
          <div className="portal-dashboard">
            <div className="partner-banner">
              <div>
                <span className="partner-tier-pill">{partner.tier}</span>
                <h3>Welcome back, {partner.fullName}</h3>
                <p>
                  Partner ID: <strong>{partner.partnerId}</strong> · {partner.city}
                  {partner.isDemo ? ' (Demo Preview)' : ''}
                </p>
              </div>
              <button
                type="button"
                className="btn btn-ghost-dark btn-sm"
                onClick={handleLogout}
              >
                <LogOut size={14} aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>

            <div className="partner-kpis">
              <div className="partner-kpi">
                <span>Business Inquiries</span>
                <strong>{queries.length}</strong>
                <small>Logged queries</small>
              </div>
              <div className="partner-kpi">
                <span>Monthly Volume (BV)</span>
                <strong>{partner.isDemo ? '12,450' : 'Pending'}</strong>
                <small>{partner.isDemo ? 'Sample preview' : 'Activates on first order'}</small>
              </div>
              <div className="partner-kpi">
                <span>Partner Margin Tier</span>
                <strong>Up to 28%</strong>
                <small>Ayurvedic drops &amp; combos</small>
              </div>
              <div className="partner-kpi">
                <span>Team Verification</span>
                <strong>{partner.isDemo ? 'Active' : 'In Review'}</strong>
                <small>Ludhiana Desk connected</small>
              </div>
            </div>

            <div className="partner-tools-row">
              <div className="partner-tool-card">
                <div className="tool-head">
                  <Users size={18} aria-hidden="true" />
                  <strong>Partner Referral ID</strong>
                </div>
                <div className="offer-code-row">
                  <code>{partner.partnerId}</code>
                  <button
                    type="button"
                    className="copy-code-btn"
                    onClick={() => copyPartnerCode(partner.partnerId)}
                  >
                    {copiedRef ? (
                      <>
                        <Check size={14} aria-hidden="true" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" /> Copy ID
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="partner-tool-card">
                <div className="tool-head">
                  <PhoneCall size={18} aria-hidden="true" />
                  <strong>Dedicated Business Desk</strong>
                </div>
                <p className="tool-desc">
                  Speak with our Ludhiana distributor onboarding team ({BRAND_CONFIG.phone}).
                </p>
                <div className="tool-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setTab('join')}
                  >
                    <UserPlus size={14} aria-hidden="true" />
                    <span>Add Territory Query</span>
                  </button>
                </div>
              </div>
            </div>

            {queries.length > 0 && (
              <div className="portal-submitted-list">
                <h3>Recent Partnership Queries ({queries.length})</h3>
                <ul>
                  {queries.slice(0, 4).map((q) => (
                    <li key={q.queryId}>
                      <div>
                        <strong>{q.queryId} · {q.partnerType}</strong>
                        <small>{q.fullName} · {q.city}</small>
                      </div>
                      <span className="status-chip">{q.status}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* 2. JOIN BUSINESS QUERY FORM TAB */}
        {tab === 'join' && (
          <div className="portal-form-wrap">
            {submittedRecord ? (
              <div className="query-success-card">
                <CheckCircle2 size={38} aria-hidden="true" />
                <h2>Business Query Received!</h2>
                <p>
                  Thank you, <strong>{submittedRecord.fullName}</strong>. Reference ID:{' '}
                  <code>{submittedRecord.queryId}</code>
                </p>
                <p className="query-sub-note">
                  Our OVNTA Wellnesss partnership team will reach out to you on{' '}
                  <strong>{submittedRecord.phone}</strong> /{' '}
                  <strong>{submittedRecord.email}</strong> within 24 working hours.
                </p>
                <div className="portal-guest-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setTab('dashboard')}
                  >
                    <ClipboardCheck size={16} aria-hidden="true" />
                    <span>View Query Status</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost-dark"
                    onClick={() => setSubmittedRecord(null)}
                  >
                    Submit Another Query
                  </button>
                </div>
              </div>
            ) : (
              <form className="portal-form" onSubmit={handleJoinSubmit} noValidate>
                <p className="portal-form-intro">
                  Share your business details below—our wholesale &amp; distributor
                  team will reach out with product catalogues, margin slabs, and
                  territory availability.
                </p>

                {queryError && (
                  <p className="portal-error" role="alert">
                    {queryError}
                  </p>
                )}

                <div className="form-grid-2">
                  <div className="form-field">
                    <label htmlFor="biz-name">Full Name</label>
                    <input
                      id="biz-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Rajesh Sharma"
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="biz-phone">Mobile Number</label>
                    <input
                      id="biz-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-field">
                    <label htmlFor="biz-email">Email Address</label>
                    <input
                      id="biz-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="biz-city">City &amp; State</label>
                    <input
                      id="biz-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Ludhiana, Punjab"
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="biz-role">Interested Partnership Type</label>
                  <select
                    id="biz-role"
                    value={partnerType}
                    onChange={(e) => setPartnerType(e.target.value)}
                  >
                    {PARTNER_ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="biz-msg">Business Background / Query (Optional)</label>
                  <textarea
                    id="biz-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your store/clinic experience or preferred district..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-block"
                  disabled={submittingQuery}
                >
                  <Send size={16} aria-hidden="true" />
                  <span>
                    {submittingQuery ? 'Submitting Query…' : 'Submit Join Business Query'}
                  </span>
                </button>
              </form>
            )}
          </div>
        )}

        {/* 3. PARTNER LOGIN TAB */}
        {tab === 'login' && !partner && (
          <div className="portal-form-wrap">
            <form className="portal-form" onSubmit={handleLoginSubmit} noValidate>
              <p className="portal-form-intro">
                Sign in using the Partner ID (`OVN-BIZ-...`) or registered email from
                your Business Query.
              </p>

              {loginError && (
                <p className="portal-error" role="alert">
                  {loginError}
                </p>
              )}

              <div className="form-field">
                <label htmlFor="login-id">Partner ID or Email</label>
                <input
                  id="login-id"
                  type="text"
                  required
                  value={loginIdentity}
                  onChange={(e) => setLoginIdentity(e.target.value)}
                  placeholder="OVN-BIZ-XXXX or email@example.com"
                />
              </div>

              <div className="form-field">
                <label htmlFor="login-pin">Partner Passcode</label>
                <input
                  id="login-pin"
                  type="password"
                  required
                  value={loginPin}
                  onChange={(e) => setLoginPin(e.target.value)}
                  placeholder="Minimum 4 characters"
                />
              </div>

              <button type="submit" className="btn btn-primary btn-block">
                <LogIn size={16} aria-hidden="true" />
                <span>Sign In to Business Dashboard</span>
              </button>
            </form>

            <div className="portal-login-footer">
              <span>Want to preview the partner experience first?</span>
              <div className="portal-footer-links">
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={enterDemoDashboard}
                >
                  Open Sample Partner Preview
                </button>
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={() => setTab('join')}
                >
                  New? Join Business →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
};
