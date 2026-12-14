'use client';

import { AnimatePresence, m } from 'motion/react';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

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
  const modalRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const openPreferences = useCallback((opener?: HTMLElement | null) => {
    const activeElement = opener ?? document.activeElement;
    returnFocusRef.current =
      activeElement instanceof HTMLElement ? activeElement : null;
    setModalOpen(true);
  }, []);

  const closePreferences = useCallback(() => {
    setModalOpen(false);
    window.requestAnimationFrame(() => {
      if (returnFocusRef.current?.isConnected) returnFocusRef.current.focus();
    });
  }, []);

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
      openPreferences(document.activeElement as HTMLElement | null);
    };

    const buttons = document.querySelectorAll('[data-open-cookie-prefs]');
    buttons.forEach((btn) => btn.addEventListener('click', onOpenPrefs));
    window.addEventListener('ne:open-cookie-prefs', onOpenPrefs);

    return () => {
      window.clearTimeout(timer);
      buttons.forEach((btn) => btn.removeEventListener('click', onOpenPrefs));
      window.removeEventListener('ne:open-cookie-prefs', onOpenPrefs);
    };
  }, [openPreferences]);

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
    closePreferences();
    applyConsentSideEffects(next);
  }, [closePreferences]);

  useEffect(() => {
    if (!modalOpen) return;
    const modal = modalRef.current;
    const focusable = Array.from(
      modal?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      ) ?? []
    );
    focusable[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closePreferences();
        return;
      }
      if (e.key !== 'Tab' || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [modalOpen, closePreferences]);

  return (
    <>
      {bannerOpen && (
        <div
          id="cookie-consent-banner"
          className="ne-cookie-banner"
          role="region"
          aria-label="Cookie consent"
        >
          <p className="ne-cookie-banner__title">Cookie &amp; Privacy Settings</p>
          <p className="ne-cookie-banner__text">
            Essential storage keeps your preferences. Optional analytics and map embeds are off
            unless you choose to enable them.{' '}
            <Link href="/privacy" style={{ color: 'var(--blue-600)', textDecoration: 'underline' }}>
              Privacy Policy
            </Link>
          </p>
          <div className="ne-cookie-banner__actions">
            <button
              type="button"
              id="btn-reject-cookies"
              className="ds-btn ds-btn--secondary"
              style={{ minHeight: '40px', padding: '8px 16px' }}
              onClick={() => saveConsent(false, false)}
            >
              Reject
            </button>
            <button
              type="button"
              id="btn-accept-cookies"
              className="ds-btn ds-btn--primary"
              style={{ minHeight: '40px', padding: '8px 16px' }}
              onClick={() => saveConsent(true, true)}
            >
              Accept
            </button>
            <button
              type="button"
              className="ds-btn ds-btn--secondary"
              style={{ minHeight: '40px', padding: '8px 12px' }}
              onClick={(event) => openPreferences(event.currentTarget)}
            >
              Manage preferences
            </button>
          </div>
        </div>
      )}

      <AnimatePresence>
        {modalOpen && (
          <m.div
            id="cookie-prefs-modal"
            className="ne-cookie-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-modal-title"
            ref={modalRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closePreferences();
            }}
          >
            <m.div
              className="ne-cookie-modal"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ type: 'spring', visualDuration: 0.28, bounce: 0 }}
            >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
              <h2 id="cookie-modal-title" className="ds-h3" style={{ margin: 0 }}>
                Cookie preferences
              </h2>
              <button
                type="button"
                id="btn-close-cookie-modal"
                className="ds-btn ds-btn--secondary"
                style={{ minHeight: '40px', padding: '4px 12px', fontSize: '1.25rem' }}
                aria-label="Close cookie preferences"
                onClick={closePreferences}
              >
                &times;
              </button>
            </div>
            <p className="ds-body" style={{ fontSize: '0.875rem', marginTop: '8px' }}>
              Choose whether to allow optional analytics and interactive map embeds. Essential
              storage is always active.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '12px',
                  background: 'var(--paper)',
                  borderRadius: 'var(--r-sm)',
                  border: '1px solid var(--hairline)',
                }}
              >
                <div>
                  <strong style={{ fontSize: '0.9rem' }}>Essential Storage</strong>
                  <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: 'var(--ink-700)' }}>
                    Stores your consent decision and keeps forms secure. Always active.
                  </p>
                </div>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: 'var(--blue-600)',
                  }}
                >
                  Always On
                </span>
              </div>

              <label
                htmlFor="pref-functional"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '12px',
                  background: 'var(--paper)',
                  borderRadius: 'var(--r-sm)',
                  border: '1px solid var(--hairline)',
                  cursor: 'pointer',
                }}
              >
                <div>
                  <strong style={{ fontSize: '0.9rem' }}>Interactive maps</strong>
                  <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: 'var(--ink-700)' }}>
                    Allows Google Maps to load on the About and Contact pages.
                  </p>
                </div>
                <input
                  type="checkbox"
                  id="pref-functional"
                  checked={functional}
                  onChange={(e) => setFunctional(e.target.checked)}
                  style={{ width: '20px', height: '20px' }}
                />
              </label>

              <label
                htmlFor="pref-analytics"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '12px',
                  background: 'var(--paper)',
                  borderRadius: 'var(--r-sm)',
                  border: '1px solid var(--hairline)',
                  cursor: 'pointer',
                }}
              >
                <div>
                  <strong style={{ fontSize: '0.9rem' }}>Analytics</strong>
                  <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: 'var(--ink-700)' }}>
                    Helps us understand how visitors use the site. No ad personalization is used.
                  </p>
                </div>
                <input
                  type="checkbox"
                  id="pref-analytics"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  style={{ width: '20px', height: '20px' }}
                />
              </label>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '20px' }}>
              <button
                type="button"
                id="btn-save-cookie-prefs"
                className="ds-btn ds-btn--primary"
                onClick={() => saveConsent(functional, analytics)}
              >
                Save Preferences
              </button>
              <button
                type="button"
                id="btn-accept-all-modal"
                className="ds-btn ds-btn--secondary"
                onClick={() => saveConsent(true, true)}
              >
                Accept All
              </button>
            </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
