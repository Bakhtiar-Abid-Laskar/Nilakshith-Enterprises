'use client';

import Image from 'next/image';
import { useCallback, useMemo, useState } from 'react';
import type { CertificateItem } from '@/content/certificates';
import { CurtainImage } from '@/components/motion/CurtainImage';
import { StaggerGroup } from '@/components/motion/Stagger';
import { LightboxModal, type LightboxSlide } from '@/components/ui/LightboxModal';

interface CertificatesShowcaseProps {
  certificates: readonly CertificateItem[];
}

export function CertificatesShowcase({ certificates }: CertificatesShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const slides: readonly LightboxSlide[] = useMemo(
    () =>
      certificates.map((cert) => ({
        src: cert.src,
        alt: cert.altText,
        width: cert.width,
        height: cert.height,
        blurDataURL: cert.blurDataURL,
        title: cert.title,
        subtitle: `${cert.kindLabel} · Issued by ${cert.issuer}`,
        caption: `${cert.customerMeaning}${cert.redacted ? ' (Sensitive numbers & signatures blurred for privacy.)' : ''}`,
      })),
    [certificates]
  );

  const openLightbox = useCallback((idx: number) => {
    setActiveIndex(idx);
  }, []);

  return (
    <div>
      <StaggerGroup className="ne-certs-grid">
        {certificates.map((cert, idx) => (
          <article key={cert.id} className="ne-cert-card">
            <div className="ne-cert-card__media">
              <button
                type="button"
                className="ne-cert-card__media-btn"
                onClick={() => openLightbox(idx)}
                aria-label={`Inspect ${cert.title}`}
              >
                <CurtainImage className="ne-curtain-fill">
                  <Image
                    src={cert.cardSrc ?? cert.src}
                    alt={cert.altText}
                    fill
                    placeholder={cert.blurDataURL ? 'blur' : 'empty'}
                    blurDataURL={cert.blurDataURL}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="ne-cert-card__img"
                  />
                </CurtainImage>
                <span className="ne-cert-card__zoom-badge" aria-hidden="true">
                  <svg
                    className="ne-cert-card__zoom-icon"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                    <path d="M11 8v6" />
                    <path d="M8 11h6" />
                  </svg>
                </span>
              </button>
            </div>

            <div className="ne-cert-card__body">
              <div className="ne-cert-card__badges">
                <span className="ne-project-card__category">{cert.kindLabel}</span>
                <span className="ne-cert-card__date">{cert.displayDate}</span>
              </div>

              <h3 className="ne-cert-card__title">{cert.title}</h3>

              <dl className="ne-cert-card__meta">
                <div>
                  <dt>Issued by</dt>
                  <dd>{cert.issuer}</dd>
                </div>
                <div>
                  <dt>Holder / Organisation</dt>
                  <dd>{cert.holderDisplay}</dd>
                </div>
              </dl>

              <p className="ne-cert-card__meaning">{cert.customerMeaning}</p>

              <div className="ne-project-card__footer">
                <button
                  type="button"
                  className="ne-cert-card__cta"
                  onClick={() => openLightbox(idx)}
                >
                  <span>Inspect Credential</span>
                  <span className="ne-cert-card__arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </StaggerGroup>

      <LightboxModal
        slides={slides}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
        ariaLabel="Certificate preview"
      />
    </div>
  );
}
