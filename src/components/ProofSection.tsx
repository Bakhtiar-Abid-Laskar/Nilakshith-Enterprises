import { Stagger } from '@/components/motion/Stagger';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  GOOGLE_MAPS_REVIEWS_URL,
  GOOGLE_RATING_SUMMARY,
  REVIEWS,
  type GoogleRatingSummary,
  type GoogleReview,
} from '@/content/reviews';

export interface ProofSectionProps {
  reviews?: readonly GoogleReview[];
  summary?: GoogleRatingSummary | null;
}

export function ProofSection({
  reviews = REVIEWS,
  summary = GOOGLE_RATING_SUMMARY,
}: ProofSectionProps) {
  const showVerifiedSummary = Boolean(summary?.verified && summary.rating > 0);
  if (reviews.length === 0 && !showVerifiedSummary) {
    return null;
  }

  return (
    <section
      id="reviews"
      className="ds-section ds-surface-paper"
      data-strip-accent="2"
      aria-labelledby="reviews-heading"
    >
      <div className="ds-container">
        <div className="ne-reviews-head">
          <div>
            <SectionHeading
              eyebrow="GOOGLE REVIEWS"
              title="Trusted Across Silchar"
              subtitle={
                showVerifiedSummary && summary
                  ? `Rated ${summary.rating.toFixed(1)} out of 5 across ${summary.reviewCount} verified Google reviews.`
                  : 'Verified feedback from local clients on Google Maps.'
              }
              align="left"
              id="reviews-heading"
            />
          </div>
          <Button href={GOOGLE_MAPS_REVIEWS_URL} variant="secondary" compact external>
            View all reviews on Google →
          </Button>
        </div>

        {reviews.length > 0 && (
          <Stagger alternating className="ne-reviews-grid">
            {reviews.map((review) => (
              <div key={review.id} data-stagger-item="" className="ne-reviews-grid__item">
                <article className="ne-review-card">
                  <div className="ne-review-card__top">
                    <span
                      className="ne-review-card__stars"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {'★'.repeat(review.rating)}
                      {'☆'.repeat(5 - review.rating)}
                    </span>
                    {review.dateLabel && (
                      <span className="ne-review-card__date">{review.dateLabel}</span>
                    )}
                  </div>
                  <blockquote className="ne-review-card__quote">
                    &ldquo;{review.text}&rdquo;
                  </blockquote>
                  <footer className="ne-review-card__author">{review.reviewerName}</footer>
                </article>
              </div>
            ))}
          </Stagger>
        )}
      </div>
    </section>
  );
}
