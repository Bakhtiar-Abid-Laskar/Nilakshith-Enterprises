import Image from 'next/image';
import {
  FEATURED_PROJECT,
  GOOGLE_RATING,
  SHOW_PROOF,
  TESTIMONIAL,
} from '@/content/proof';
import { DashedFrame } from './ui/DashedFrame';
import { IndexLabel } from './ui/IndexLabel';
import { SectionHeading } from './ui/SectionHeading';

export function ProofSection() {
  if (!SHOW_PROOF) return null;

  return (
    <section className="ds-section ds-surface-paper" aria-labelledby="proof-heading">
      <div className="ds-container">
        <SectionHeading
          eyebrow="FIELD WORK"
          title="Recent Work Across Barak Valley"
          subtitle="Verified installations and client feedback from Silchar and surrounding districts."
          id="proof-heading"
        />

        <div className="ne-proof-bento">
          <DashedFrame as="article" className="ne-proof-card ne-proof-card--wide">
            <div className="ne-proof-card__meta">
              <IndexLabel index={1} />
              <span className="ds-spec-caption">{FEATURED_PROJECT.location}</span>
            </div>
            <h3 className="ds-h3">{FEATURED_PROJECT.title}</h3>
            <p className="ds-body">{FEATURED_PROJECT.scope}</p>
            {FEATURED_PROJECT.photoSrc ? (
              <div className="ne-proof-photo">
                <Image
                  src={FEATURED_PROJECT.photoSrc}
                  alt={FEATURED_PROJECT.photoAlt}
                  width={720}
                  height={420}
                  style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                />
              </div>
            ) : (
              <div className="ne-proof-placeholder">
                <span>TODO: Supply real installation photo</span>
              </div>
            )}
          </DashedFrame>

          <DashedFrame as="article" className="ne-proof-card">
            <div className="ne-proof-card__meta">
              <IndexLabel index={2} />
              <span className="ds-spec-caption">GOOGLE RATING</span>
            </div>
            <div className="ne-proof-stat">{GOOGLE_RATING.score}</div>
            <p className="ds-body">
              {GOOGLE_RATING.reviewCount} verified reviews on Google Maps
            </p>
          </DashedFrame>

          <DashedFrame as="article" className="ne-proof-card">
            <div className="ne-proof-card__meta">
              <IndexLabel index={3} />
              <span className="ds-spec-caption">CLIENT NOTE</span>
            </div>
            <blockquote className="ne-proof-quote">“{TESTIMONIAL.quote}”</blockquote>
            <p className="ds-spec-caption">
              {TESTIMONIAL.author} · {TESTIMONIAL.locality}
            </p>
          </DashedFrame>

          <DashedFrame as="article" className="ne-proof-card">
            <div className="ne-proof-card__meta">
              <IndexLabel index={4} />
              <span className="ds-spec-caption">COVERAGE</span>
            </div>
            <h3 className="ds-h3">Silchar &amp; Cachar</h3>
            <p className="ds-body">
              On-site installation and AMC across Silchar, Rangirkhari, Hailakandi, and Karimganj.
            </p>
          </DashedFrame>
        </div>
      </div>
    </section>
  );
}
