'use client';

import Link from 'next/link';
import { SITE } from '@/content/site';
import { WhatsAppIcon } from './WhatsAppIcon';

export function MobileContactBar() {
  return (
    <div className="ne-mobile-contact-bar" role="navigation" aria-label="Quick contact actions">
      <a
        href={SITE.whatsappDefaultUrl}
        className="ne-mobile-contact-bar__btn ne-mobile-contact-bar__btn--whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        data-wa-cta="mobile-sticky-bar"
      >
        <WhatsAppIcon size={20} />
        <span>WhatsApp</span>
      </a>
      <Link
        href="/contact"
        className="ne-mobile-contact-bar__btn ne-mobile-contact-bar__btn--quote"
      >
        Get Quote
      </Link>
    </div>
  );
}