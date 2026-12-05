'use client';

import { useEffect, useState } from 'react';
import { getStoredConsent, type ConsentState } from './CookieConsent';

interface ConsentIframeProps {
  src: string;
  title: string;
  className?: string;
  style?: React.CSSProperties;
  allowFullScreen?: boolean;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
  facadeImage?: string;
  facadeAlt?: string;
  height?: string;
}

export function ConsentIframe({
  src,
  title,
  className,
  style,
  allowFullScreen = true,
  referrerPolicy = 'no-referrer-when-downgrade',
  facadeImage,
  facadeAlt = 'Interactive map preview',
  height = '300px',
}: ConsentIframeProps) {
  const [allowed, setAllowed] = useState(false);
  const [loaded, setLoaded] = useState(!facadeImage);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const existing = getStoredConsent();
      if (existing?.functional) setAllowed(true);
    }, 0);

    const onUpdated = (e: Event) => {
      const detail = (e as CustomEvent<ConsentState>).detail;
      setAllowed(Boolean(detail?.functional));
    };

    window.addEventListener('ne:consent-updated', onUpdated);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('ne:consent-updated', onUpdated);
    };
  }, []);

  if (allowed && loaded) {
    return (
      <iframe
        src={src}
        title={title}
        className={className}
        style={{ border: 0, width: '100%', height, display: 'block', ...style }}
        loading="lazy"
        allowFullScreen={allowFullScreen}
        referrerPolicy={referrerPolicy}
      />
    );
  }

  if (facadeImage) {
    return (
      <div
        style={{
          border: '1px solid var(--hairline-strong)',
          borderRadius: 'var(--r-md)',
          overflow: 'hidden',
          height,
          position: 'relative',
          background: 'var(--paper-2)',
          ...style,
        }}
      >
        <img
          src={facadeImage}
          width={600}
          height={400}
          alt={facadeAlt}
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: '14px',
            background:
              'linear-gradient(180deg, rgba(10,16,32,0.06) 0%, rgba(10,16,32,0.72) 100%)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              background: 'rgba(255,255,255,0.96)',
              padding: '10px 12px',
              borderRadius: 'var(--r-sm)',
              border: '1px solid var(--hairline)',
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: 'var(--blue-600)',
                }}
              >
                Silchar Office · 24.80°N, 92.78°E
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--ink-950)' }}>
                Kathal Road, Rangirkhari, Silchar 788005
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <a
                href="https://maps.google.com/?q=Kathal+Road,+Rangirkhari,+Silchar,+Assam+788005"
                target="_blank"
                rel="noopener noreferrer"
                className="ds-btn ds-btn--secondary"
                style={{ minHeight: '36px', padding: '6px 12px', fontSize: '0.8rem' }}
              >
                Open Maps →
              </a>
              <button
                type="button"
                className="ds-btn ds-btn--primary"
                style={{ minHeight: '36px', padding: '6px 12px', fontSize: '0.8rem' }}
                onClick={() => {
                  if (allowed) setLoaded(true);
                  else window.dispatchEvent(new CustomEvent('ne:open-cookie-prefs'));
                }}
              >
                {allowed ? 'Load Interactive Map' : 'Enable Map Embed'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="consent-iframe-placeholder"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 'var(--space-6)',
        background: 'var(--color-bg-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        minHeight: height,
        gap: 'var(--space-3)',
        ...style,
      }}
    >
      <p style={{ fontWeight: 700, color: 'var(--color-text-primary)', margin: 0 }}>
        Interactive Map Blocked Until Consent
      </p>
      <p style={{ color: 'var(--color-text-secondary)', maxWidth: '420px', margin: 0 }}>
        Functional cookies are disabled. Allow functional cookies to load this embedded map.
      </p>
      <button
        type="button"
        className="btn btn--primary"
        onClick={() => window.dispatchEvent(new CustomEvent('ne:open-cookie-prefs'))}
      >
        Cookie Preferences
      </button>
    </div>
  );
}
