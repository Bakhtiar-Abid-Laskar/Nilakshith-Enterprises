import Image from 'next/image';
import { HeroIllustrationAnimation } from '@/components/hero/HeroIllustrationAnimation';

/**
 * Hero visual asset configuration.
 * Drop a real wide-angle photograph (4:3, e.g. 1200x900 .webp) into
 * `public/assets/img/hero-office.webp` and update `HERO_IMAGE_SRC` below when ready.
 * Currently uses the brand's custom multi-discipline 3D/isometric visual `/assets/img/hero-solutions.webp`.
 */
export const HERO_IMAGE_SRC = '/assets/img/hero-solutions.webp';
export const HERO_IMAGE_ALT =
  'Nilakshith Enterprise integrated solutions: network server rack, CCTV security dome, web portal interface, and solar array';

interface HeroImagePlaceholderProps {
  src?: string;
  alt?: string;
  className?: string;
}

export function HeroImagePlaceholder({
  src = HERO_IMAGE_SRC,
  alt = HERO_IMAGE_ALT,
  className = '',
}: HeroImagePlaceholderProps) {
  return (
    <div className={`ne-hero-visual ${className}`.trim()}>
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="(max-width: 959px) 100vw, 45vw"
        className="ne-hero-visual__img"
      />
      <HeroIllustrationAnimation />
    </div>
  );
}
