import { SITE } from '@/content/site';
import { WhatsAppIcon } from './WhatsAppIcon';

export function WhatsAppFloat() {
  return (
    <aside className="ne-wa-float-wrap" aria-label="Quick WhatsApp contact">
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
