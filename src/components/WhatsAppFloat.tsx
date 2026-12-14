'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SITE } from '@/content/site';
import { WhatsAppIcon } from './WhatsAppIcon';

export function WhatsAppFloat() {
  const pathname = usePathname();
  return pathname === '/' ? <HomePageWhatsAppFloat /> : <WhatsAppLink />;
}

function HomePageWhatsAppFloat() {
  const [homeHeroVisible, setHomeHeroVisible] = useState(true);

  useEffect(() => {
    const hero = document.querySelector('.ne-hero-light');
    if (!hero || !('IntersectionObserver' in window)) {
      const frame = window.requestAnimationFrame(() => setHomeHeroVisible(false));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => setHomeHeroVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.05 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return <WhatsAppLink homeHeroVisible={homeHeroVisible} />;
}

function WhatsAppLink({ homeHeroVisible = false }: { homeHeroVisible?: boolean }) {
  return (
    <aside
      className="ne-wa-float-wrap"
      aria-label="Quick WhatsApp contact"
      data-home-hero-visible={homeHeroVisible ? 'true' : undefined}
    >
      <span className="ne-wa-float-tooltip" aria-hidden="true">
        Chat on WhatsApp
      </span>
      <a
        href={SITE.whatsappDefaultUrl}
        className="ne-wa-float-btn"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        data-wa-cta="floating-button"
      >
        <WhatsAppIcon size={28} />
      </a>
    </aside>
  );
}
