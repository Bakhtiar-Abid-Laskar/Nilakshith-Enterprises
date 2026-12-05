'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';

export interface ConsentState {
  essential: true;
  functional: boolean;
  analytics: boolean;
  timestamp: string;
}

const CONSENT_KEY = 'ne_consent_v1';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function getStoredConsent(): ConsentState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ConsentState;
  } catch {
    return null;
  }
}

function applyConsentSideEffects(state: ConsentState) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: state.analytics ? 'granted' : 'denied',
      functionality_storage: state.functional ? 'granted' : 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  }
  window.dispatchEvent(new CustomEvent('ne:consent-updated', { detail: state }));
}

export function CookieConsent() {
  const [bannerOpen, setBannerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [functional, setFunctional] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const existing = getStoredConsent();
      if (!existing) {
        setBannerOpen(true);
      } else {
        setFunctional(Boolean(existing.functional));
        setAnalytics(Boolean(existing.analytics));
        applyConsentSideEffects(existing);
      }
    }, 0);

    const onOpenPrefs = () => {
      const current = getStoredConsent();
      setFunctional(Boolean(current?.functional));
      setAnalytics(Boolean(current?.analytics));
      setModalOpen(true);
    };

    const buttons = document.querySelectorAll('[data-open-cookie-prefs]');
    buttons.forEach((btn) => btn.addEventListener('click', onOpenPrefs));
    window.addEventListener('ne:open-cookie-prefs', onOpenPrefs);

    return () => {
      window.clearTimeout(timer);
      buttons.forEach((btn) => btn.removeEventListener('click', onOpenPrefs));
      window.removeEventListener('ne:open-cookie-prefs', onOpenPrefs);
    };
  }, []);

  const saveConsent = useCallback((func: boolean, anal: boolean) => {
    const next: ConsentState = {
      essential: true,
      functional: func,
      analytics: anal,
      timestamp: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
    setFunctional(func);
    setAnalytics(anal);
    setBannerOpen(false);
    setModalOpen(false);
    applyConsentSideEffects(next);
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  return (
    <>
      <div
        id="cookie-consent-banner"
        className={`cookie-banner${bannerOpen ? '' : ' hidden'}`}
        role="region"
        aria-label="Cookie consent"
      >
        <div className="cookie-banner__inner">
          <div className="cookie-banner__text">
            We use essential cookies and optional analytics/maps.{' '}
            <Link href="/privacy" className="cookie-banner__link">
              Privacy Policy
            </Link>
          </div>
          <div className="cookie-banner__actions">
            <button
              type="button"
              id="btn-reject-cookies"
              className="btn btn--cookie-reject"
              onClick={() => saveConsent(false, false)}
            >
              Reject
            </button>
            <button
              type="button"
              id="btn-accept-cookies"
              className="btn btn--cookie-accept"
              onClick={() => saveConsent(true, true)}
            >
              Accept
            </button>
          </div>
        </div>
      </div>

      <div
        id="cookie-prefs-modal"
        className={`cookie-modal${modalOpen ? '' : ' hidden'}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) setModalOpen(false);
        }}
      >
        <div className="cookie-modal__card">
          <div className="cookie-modal__header">
            <h2 id="cookie-modal-title">Cookie &amp; Privacy Preferences</h2>
            <button
              type="button"
              id="btn-close-cookie-modal"
              className="cookie-modal__close"
              aria-label="Close cookie preferences"
              onClick={() => setModalOpen(false)}
            >
              &times;
            </button>
          </div>
          <p className="cookie-modal__desc">
            Manage which categories of cookies or third-party embeds are allowed on this browser.
          </p>
          <div className="cookie-modal__list">
            <div className="cookie-modal__item">
              <div>
                <strong>Essential Storage</strong>
                <p>Stores your consent decision and keeps forms secure. Always active.</p>
              </div>
              <span className="cookie-modal__always">Always On</span>
            </div>
            <label className="cookie-modal__item" htmlFor="pref-functional">
              <div>
                <strong>Functional (Interactive Maps)</strong>
                <p>Allows embedded Google Maps on About and Contact pages.</p>
              </div>
              <input
                type="checkbox"
                id="pref-functional"
                checked={functional}
                onChange={(e) => setFunctional(e.target.checked)}
              />
            </label>
            <label className="cookie-modal__item" htmlFor="pref-analytics">
              <div>
                <strong>Analytics</strong>
                <p>Helps us measure traffic and AI search referrals (no ad personalization).</p>
              </div>
              <input
                type="checkbox"
                id="pref-analytics"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
              />
            </label>
          </div>
          <div className="cookie-modal__actions">
            <button
              type="button"
              id="btn-save-cookie-prefs"
              className="btn btn--primary"
              onClick={() => saveConsent(functional, analytics)}
            >
              Save Preferences
            </button>
            <button
              type="button"
              id="btn-accept-all-modal"
              className="btn btn--outline"
              onClick={() => saveConsent(true, true)}
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
