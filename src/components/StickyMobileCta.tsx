'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SITE } from '@/content/site';

export function StickyMobileCta() {
  const pathname = usePathname();
  const [inputFocused, setInputFocused] = useState(false);
  const [formInView, setFormInView] = useState(false);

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

    const formEl = document.getElementById('enquiry-form');
    let observer: IntersectionObserver | null = null;
    if (formEl && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          setFormInView(entry.isIntersecting);
        },
        { threshold: 0.1 }
      );
      observer.observe(formEl);
    } else {
      const resetTimer = window.setTimeout(() => setFormInView(false), 0);
      return () => {
        window.clearTimeout(resetTimer);
        document.removeEventListener('focusin', onFocusIn);
        document.removeEventListener('focusout', onFocusOut);
      };
    }

    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
      observer?.disconnect();
    };
  }, [pathname]);

  const hidden = inputFocused || formInView;

  return (
    <div
      id="sticky-mobile-cta"
      className={`ne-sticky-mobile${hidden ? ' is-hidden' : ''}`}
      role="region"
      aria-label="Quick contact actions"
    >
      <a href={`tel:${SITE.phone}`} className="ne-sticky-mobile__btn ne-sticky-mobile__btn--call">
        Call Now
      </a>
      <a
        href={SITE.whatsappDefaultUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="ne-sticky-mobile__btn ne-sticky-mobile__btn--wa"
        data-wa-cta="sticky-mobile"
      >
        WhatsApp
      </a>
      <Link href="/contact" className="ne-sticky-mobile__btn ne-sticky-mobile__btn--quote">
        Get Quote
      </Link>
    </div>
  );
}
