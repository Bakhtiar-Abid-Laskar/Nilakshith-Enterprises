'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { SITE } from '@/content/site';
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
  facadeAlt = 'Nilakshith Enterprise service area map in Silchar',
  height = '260px',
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
        style={{
          border: 0,
          width: '100%',
          height,
          display: 'block',
          borderRadius: 'var(--r-md)',
          ...style,
        }}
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
          border: '1px dashed var(--border-grey)',
          borderRadius: 'var(--r-md)',
          overflow: 'hidden',
          height,
          position: 'relative',
          background: 'var(--bg-secondary)',
          ...style,
        }}
      >
        <Image
          src={facadeImage}
          width={600}
          height={400}
          alt={facadeAlt}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: '12px',
            background:
              'linear-gradient(180deg, rgba(11,22,40,0.04) 0%, rgba(11,22,40,0.68) 100%)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              background: 'var(--surface-white)',
              padding: '12px 14px',
              borderRadius: 'var(--r-sm)',
              border: '1px solid var(--border-light)',
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--blue-600)',
                }}
              >
                Silchar Office · 24.80°N, 92.78°E
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--navy-950)' }}>
                {SITE.address.shortStreet}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <a
                href={SITE.address.mapsShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-btn ds-btn--primary ds-btn--compact"
              >
                Open in Google Maps →
              </a>
              <button
                type="button"
                className="ds-btn ds-btn--secondary ds-btn--compact"
                onClick={() => {
                  if (allowed) setLoaded(true);
                  else window.dispatchEvent(new CustomEvent('ne:open-cookie-prefs'));
                }}
              >
                {allowed ? 'Interactive Map' : 'Load Map Embed'}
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
        padding: '24px',
        background: 'var(--bg-page)',
        border: '1px dashed var(--border-grey)',
        borderRadius: 'var(--r-md)',
        minHeight: height,
        gap: '12px',
        ...style,
      }}
    >
      <p style={{ fontWeight: 600, color: 'var(--navy-950)', margin: 0 }}>
        Interactive Map Requires Functional Cookies
      </p>
      <p style={{ color: 'var(--text-secondary)', maxWidth: '420px', margin: 0, fontSize: '0.9rem' }}>
        Allow functional cookies to load the embedded map, or open our Silchar office directly in
        Google Maps.
      </p>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <a
          href={SITE.address.mapsShortUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ds-btn ds-btn--primary ds-btn--compact"
        >
          Open in Google Maps →
        </a>
        <button
          type="button"
          className="ds-btn ds-btn--secondary ds-btn--compact"
          onClick={() => window.dispatchEvent(new CustomEvent('ne:open-cookie-prefs'))}
        >
          Cookie Preferences
        </button>
      </div>
    </div>
  );
}
