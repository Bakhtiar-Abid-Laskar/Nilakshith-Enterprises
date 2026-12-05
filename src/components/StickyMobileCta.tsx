'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const WA_URL =
  'https://wa.me/919706817032?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20your%20services.';

export function StickyMobileCta() {
  const [inputFocused, setInputFocused] = useState(false);

  useEffect(() => {
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        setInputFocused(true);
      }
    };
    const onFocusOut = () => setInputFocused(false);

    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  return (
    <div
      id="sticky-mobile-cta"
      className={`sticky-mobile-cta${inputFocused ? ' hidden' : ''}`}
      role="region"
      aria-label="Quick contact actions"
    >
      <a href="tel:+919706817032" className="sticky-mobile-cta__btn sticky-mobile-cta__btn--call">
        Call Now
      </a>
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="sticky-mobile-cta__btn sticky-mobile-cta__btn--wa"
        data-wa-cta="sticky-mobile"
      >
        WhatsApp
      </a>
      <Link href="/contact" className="sticky-mobile-cta__btn sticky-mobile-cta__btn--quote">
        Get Quote
      </Link>
    </div>
  );
}
