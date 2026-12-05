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
        role="button"
        tabIndex={0}
        onClick={() => {
          if (allowed) setLoaded(true);
          else window.dispatchEvent(new CustomEvent('ne:open-cookie-prefs'));
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (allowed) setLoaded(true);
            else window.dispatchEvent(new CustomEvent('ne:open-cookie-prefs'));
          }
        }}
        style={{
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          height,
          position: 'relative',
          cursor: 'pointer',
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
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(0,0,0,0.15)',
          }}
        >
          <span className="btn btn--primary" style={{ pointerEvents: 'none' }}>
            {allowed ? 'View Interactive Map' : 'Enable Functional Cookies to View Map'}
          </span>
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
