import { CERTIFICATES, hasCertificates } from '@/content/certificates';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';

export function CertifiedTrustStrip({ compact = false }: { compact?: boolean }) {
  if (!hasCertificates()) return null;

  const items = CERTIFICATES;

  return (
    <section
      className={compact ? 'ne-cert-strip' : 'ds-section ds-surface-paper'}
      aria-labelledby="certified-trust-heading"
    >
      <div className="ds-container">
        <div className="ne-cert-strip__inner">
          <div>
            <Eyebrow align="left">CERTIFIED &amp; TRUSTED</Eyebrow>
            <h2 id="certified-trust-heading" className="ne-cert-strip__title">
              Official Partner Appointments &amp; Engineering Credentials
            </h2>
          </div>

          <ul className="ne-cert-strip__list" role="list">
            {items.map((cert) => (
              <li key={cert.id} className="ne-cert-strip__pill">
                <span className="ne-cert-strip__issuer">{cert.issuer}</span>
                <span className="ne-cert-strip__label">{cert.kindLabel}</span>
              </li>
            ))}
          </ul>

          <Button href="/certifications" variant="secondary" compact>
            View All Certifications ({items.length}) →
          </Button>
        </div>
      </div>
    </section>
  );
}
