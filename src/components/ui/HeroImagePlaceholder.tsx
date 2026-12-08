import Image from 'next/image';

/**
 * Drop the real hero photograph (recommended landscape 4:3, e.g. 1200x900 .webp)
 * into `public/assets/img/hero-office.webp` and set `HERO_IMAGE_SRC` below to
 * `'/assets/img/hero-office.webp'`. While `null`, a designed architectural
 * placeholder is rendered with a fixed 4:3 aspect ratio (zero layout shift).
 */
export const HERO_IMAGE_SRC: string | null = null;
export const HERO_IMAGE_ALT =
  'Nilakshith Enterprise engineers installing IT, CCTV, and solar systems in Silchar, Assam';

interface HeroImagePlaceholderProps {
  src?: string | null;
  alt?: string;
  className?: string;
}

export function HeroImagePlaceholder({
  src = HERO_IMAGE_SRC,
  alt = HERO_IMAGE_ALT,
  className = '',
}: HeroImagePlaceholderProps) {
  if (src) {
    return (
      <div className={`ne-hero-visual ne-hero-visual--photo ${className}`.trim()}>
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(max-width: 959px) 100vw, 44vw"
          className="ne-hero-visual__img"
        />
      </div>
    );
  }

  return (
    <div className={`ne-hero-visual ${className}`.trim()} aria-hidden="true">
      <svg
        viewBox="0 0 480 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="ne-hero-visual__svg"
      >
        <defs>
          <linearGradient id="ne-hero-bg-grad" x1="0" y1="0" x2="480" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#071B4D" />
            <stop offset="55%" stopColor="#0A3AB0" />
            <stop offset="100%" stopColor="#1E6BFF" />
          </linearGradient>
          <linearGradient id="ne-hero-card-grad" x1="120" y1="70" x2="360" y2="290" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(255,255,255,0.16)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.04)" />
          </linearGradient>
          <pattern id="ne-hero-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" stroke="rgba(168,204,255,0.14)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect width="480" height="360" fill="url(#ne-hero-bg-grad)" />
        <rect width="480" height="360" fill="url(#ne-hero-grid)" />

        {/* Architectural accent stripes */}
        <rect x="0" y="316" width="480" height="10" fill="#4DA3FF" fillOpacity="0.9" />
        <rect x="0" y="328" width="480" height="10" fill="#1E6BFF" fillOpacity="0.9" />
        <rect x="0" y="340" width="480" height="10" fill="#0B4FE0" fillOpacity="0.9" />
        <rect x="0" y="352" width="480" height="8" fill="#071B4D" />

        {/* Translucent system frame */}
        <rect
          x="56"
          y="46"
          width="368"
          height="236"
          rx="16"
          fill="url(#ne-hero-card-grad)"
          stroke="rgba(168,204,255,0.34)"
          strokeWidth="1.25"
        />

        {/* Connected core topology */}
        <path
          d="M150 118 L240 164 L330 118 M150 212 L240 164 L330 212 M240 94 L240 234"
          stroke="#6AA9FF"
          strokeWidth="1.75"
          strokeDasharray="4 4"
        />

        {/* Central hub node */}
        <circle cx="240" cy="164" r="34" fill="#071B4D" stroke="#00C2FF" strokeWidth="2.5" />
        <circle cx="240" cy="164" r="18" fill="#1E6BFF" fillOpacity="0.35" stroke="#A8CCFF" strokeWidth="1.5" />
        <circle cx="240" cy="164" r="6" fill="#00C2FF" />

        {/* Four service pillar satellite nodes */}
        <g>
          <rect x="108" y="88" width="64" height="44" rx="10" fill="#0A3AB0" stroke="#6AA9FF" strokeWidth="1.5" />
          <path d="M128 110 H152 M128 118 H144" stroke="#EAF3FF" strokeWidth="2" strokeLinecap="round" />
          <circle cx="154" cy="100" r="3" fill="#00C2FF" />
        </g>

        <g>
          <rect x="308" y="88" width="64" height="44" rx="10" fill="#0A3AB0" stroke="#6AA9FF" strokeWidth="1.5" />
          <circle cx="340" cy="110" r="10" stroke="#EAF3FF" strokeWidth="2" />
          <circle cx="340" cy="110" r="3.5" fill="#00C2FF" />
        </g>

        <g>
          <rect x="108" y="194" width="64" height="44" rx="10" fill="#0A3AB0" stroke="#6AA9FF" strokeWidth="1.5" />
          <rect x="122" y="205" width="36" height="22" rx="4" stroke="#EAF3FF" strokeWidth="1.75" />
          <line x1="128" y1="213" x2="146" y2="213" stroke="#00C2FF" strokeWidth="2" strokeLinecap="round" />
        </g>

        <g>
          <rect x="308" y="194" width="64" height="44" rx="10" fill="#0A3AB0" stroke="#6AA9FF" strokeWidth="1.5" />
          <polygon points="322,226 334,204 358,204 346,226" stroke="#EAF3FF" strokeWidth="1.75" fill="#1E6BFF" fillOpacity="0.35" />
          <line x1="336" y1="204" x2="328" y2="226" stroke="#6AA9FF" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}
