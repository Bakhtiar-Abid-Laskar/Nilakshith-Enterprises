export const GOOGLE_MAPS_REVIEWS_URL =
  'https://www.google.com/maps/place/NILAKSHITH+ENTERPRISE/@24.8025054,92.7821279,17z/data=!3m1!4b1!4m6!3m5!1s0x374e4bf68d1d8b05:0xfc15cedc07960658!8m2!3d24.8025006!4d92.7847028!16s%2Fg%2F11n4vtpqrw';

export interface GoogleReview {
  id: string;
  /** Exact reviewer display name as shown on Google Maps */
  reviewerName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Verbatim review text from Google Maps */
  text: string;
  dateLabel?: string;
}

export interface GoogleRatingSummary {
  rating: number;
  reviewCount: number;
  /** Must only be set true when pasted directly from verified Google Business Profile */
  verified: boolean;
}

/**
 * Set to your verified rating & review count from Google Business Profile,
 * or leave `null` while unverified (nothing unverified is displayed publicly).
 * Example:
 *   export const GOOGLE_RATING_SUMMARY: GoogleRatingSummary | null = {
 *     rating: 4.9,
 *     reviewCount: 42,
 *     verified: true,
 *   };
 */
export const GOOGLE_RATING_SUMMARY: GoogleRatingSummary | null = null;

/**
 * Paste verified verbatim reviews from your Google Business Profile listing here.
 * While empty (`[]`), the Reviews section stays hidden on the website.
 * Example:
 *   {
 *     id: 'rev-1',
 *     reviewerName: 'Exact Google Name',
 *     rating: 5,
 *     text: 'Verbatim review quote from Google Maps listing.',
 *     dateLabel: 'Google Review',
 *   }
 */
export const REVIEWS: readonly GoogleReview[] = [];

export function hasReviews(): boolean {
  return REVIEWS.length > 0 || Boolean(GOOGLE_RATING_SUMMARY?.verified);
}
