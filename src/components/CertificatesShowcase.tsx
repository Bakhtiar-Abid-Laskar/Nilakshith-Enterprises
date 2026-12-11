'use client';

import Image from 'next/image';
import { useCallback, useMemo, useState } from 'react';
import type { CertificateItem } from '@/content/certificates';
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
      <div className="ne-certs-grid">
        {certificates.map((cert, idx) => (
          <article key={cert.id} className="ne-cert-card">
            <div className="ne-cert-card__media">
              <Image
                src={cert.cardSrc ?? cert.src}
                alt={cert.altText}
                fill
                placeholder={cert.blurDataURL ? 'blur' : 'empty'}
                blurDataURL={cert.blurDataURL}
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                className="ne-cert-card__img"
              />
              <button
                type="button"
                className="ne-cert-card__zoom-btn"
                onClick={() => openLightbox(idx)}
                aria-label={`Inspect ${cert.title}`}
              >
                <span className="ne-cert-card__zoom-hint">Inspect</span>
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
            </div>
          </article>
        ))}
      </div>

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
