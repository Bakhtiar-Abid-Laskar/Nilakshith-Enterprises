/**
 * Proof & Social Evidence Content
 * Set SHOW_PROOF = true only after replacing all TODO placeholders with verified,
 * real installation photos, Google rating data, and authentic client testimonials.
 */
export const SHOW_PROOF = false;

export interface FeaturedProjectProof {
  title: string;
  location: string;
  scope: string;
  photoSrc: string | null; // TODO: Supply verified installation photo path under /assets/img/projects/
  photoAlt: string;
  isPlaceholder: boolean;
}

export interface GoogleRatingProof {
  score: string; // TODO: Supply verified Google Business Profile rating
  reviewCount: string; // TODO: Supply verified review count
  profileUrl: string;
  isPlaceholder: boolean;
}

export interface TestimonialProof {
  quote: string; // TODO: Supply verified client quote
  author: string; // TODO: Supply verified client name/role
  locality: string;
  isPlaceholder: boolean;
}

export const FEATURED_PROJECT: FeaturedProjectProof = {
  title: 'TODO: Featured Silchar Installation',
  location: 'Silchar, Barak Valley',
  scope: 'TODO: e.g. 16-Channel IP CCTV + Structured Cat6 Cabling',
  photoSrc: null,
  photoAlt: 'TODO: Installation photo in Silchar',
  isPlaceholder: true,
};

export const GOOGLE_RATING: GoogleRatingProof = {
  score: 'TODO',
  reviewCount: 'TODO',
  profileUrl: 'https://www.google.com/maps/place/NILAKSHITH+ENTERPRISE/@24.8025006,92.7847028,17z',
  isPlaceholder: true,
};

export const TESTIMONIAL: TestimonialProof = {
  quote: 'TODO: Add verified client testimonial from a Silchar or Barak Valley customer.',
  author: 'TODO: Client Name',
  locality: 'Silchar, Assam',
  isPlaceholder: true,
};
