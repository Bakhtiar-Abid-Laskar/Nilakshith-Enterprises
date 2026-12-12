'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import type { ProjectPhoto } from '@/content/projects';
import { CurtainImage } from '@/components/motion/CurtainImage';
import { LightboxModal, type LightboxSlide } from '@/components/ui/LightboxModal';

interface ProjectDetailGalleryProps {
  projectName: string;
  categoryLabel: string;
  photos: readonly ProjectPhoto[];
}

export function ProjectDetailGallery({
  projectName,
  categoryLabel,
  photos,
}: ProjectDetailGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const slides: readonly LightboxSlide[] = useMemo(
    () =>
      photos.map((photo) => ({
        src: photo.src,
        alt: photo.alt,
        width: photo.width,
        height: photo.height,
        blurDataURL: photo.blurDataURL,
        title: projectName,
        subtitle: categoryLabel,
        caption: photo.caption || photo.alt,
      })),
    [photos, projectName, categoryLabel]
  );

  return (
    <div>
      <div className="ne-project-gallery-grid">
        {photos.map((photo, idx) => (
          <figure key={photo.src} className="ne-project-gallery-item">
            <button
              type="button"
              className="ne-project-gallery-item__btn"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View full size photo: ${photo.alt}`}
            >
              <CurtainImage className="ne-curtain-fill">
                <Image
                  src={photo.cardSrc ?? photo.src}
                  alt={photo.alt}
                  fill
                  placeholder={photo.blurDataURL ? 'blur' : 'empty'}
                  blurDataURL={photo.blurDataURL}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 45vw"
                  className="ne-project-card__img"
                />
              </CurtainImage>
            </button>
            {photo.caption && (
              <figcaption className="ne-project-gallery-item__caption">{photo.caption}</figcaption>
            )}
          </figure>
        ))}
      </div>

      <LightboxModal
        slides={slides}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
        ariaLabel={`${projectName} photos`}
      />
    </div>
  );
}
