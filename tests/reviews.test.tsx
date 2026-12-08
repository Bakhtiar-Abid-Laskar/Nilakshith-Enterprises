import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProofSection } from '@/components/ProofSection';
import {
  GOOGLE_MAPS_REVIEWS_URL,
  GOOGLE_RATING_SUMMARY,
  REVIEWS,
  hasReviews,
} from '@/content/reviews';

describe('Reviews & ProofSection module', () => {
  it('keeps public REVIEWS empty and hides ProofSection until verified reviews are supplied', () => {
    expect(REVIEWS).toHaveLength(0);
    expect(GOOGLE_RATING_SUMMARY).toBeNull();
    expect(hasReviews()).toBe(false);

    const { container } = render(<ProofSection />);
    expect(container.firstChild).toBeNull();
  });

  it('renders attributed verbatim reviews, verified rating, and View all reviews on Google link', () => {
    render(
      <ProofSection
        summary={{ rating: 4.9, reviewCount: 25, verified: true }}
        reviews={[
          {
            id: 'r1',
            reviewerName: 'Verified Customer',
            rating: 5,
            text: 'Clean CCTV wiring and timely installation.',
            dateLabel: 'Google Review',
          },
        ]}
      />
    );

    expect(screen.getByText(/Rated 4.9 out of 5 across 25 verified Google reviews/i)).toBeInTheDocument();
    expect(screen.getByText(/Clean CCTV wiring and timely installation\./i)).toBeInTheDocument();
    expect(screen.getByText('Verified Customer')).toBeInTheDocument();
    const link = screen.getByRole('link', { name: /View all reviews on Google/i });
    expect(link).toHaveAttribute('href', GOOGLE_MAPS_REVIEWS_URL);
  });
});
