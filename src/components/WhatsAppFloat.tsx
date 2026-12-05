import { WhatsAppIcon } from './WhatsAppIcon';

export function WhatsAppFloat() {
  return (
    <div className="ne-wa-float-wrap">
      <a
        href="https://wa.me/919706817032?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20your%20services."
        className="ne-wa-float-btn"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        data-wa-cta="floating-button"
      >
        <WhatsAppIcon size={20} />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
