import type { Metadata } from 'next';
import type { ServiceDefinition } from '@/content/services';
import { SITE } from '@/content/site';

export const DEFAULT_OG_IMAGE_URL = `${SITE.url}/images/og-nilakshith.webp`;

export function buildPageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  type?: 'website' | 'article';
  imageUrl?: string;
  imageAlt?: string;
}): Metadata {
  const canonicalUrl = opts.path === '/' ? `${SITE.url}/` : `${SITE.url}${opts.path}`;
  const ogImg = opts.imageUrl || DEFAULT_OG_IMAGE_URL;
  const ogAlt =
    opts.imageAlt ||
    'Nilakshith Enterprise — Network Infrastructure, CCTV, Website & App Development, IT Support and Solar Solutions in Silchar';

  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: opts.type ?? 'website',
      title: opts.ogTitle ?? opts.title,
      description: opts.ogDescription ?? opts.description,
      url: canonicalUrl,
      siteName: SITE.name,
      locale: 'en_IN',
      images: [{ url: ogImg, width: 1200, height: 630, alt: ogAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: opts.ogTitle ?? opts.title,
      description: opts.ogDescription ?? opts.description,
      images: [ogImg],
    },
  };
}

export function buildServiceMetadata(service: ServiceDefinition): Metadata {
  return buildPageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/${service.slug}`,
    imageUrl: service.photoSrc ? `${SITE.url}${service.photoSrc}` : DEFAULT_OG_IMAGE_URL,
    imageAlt: service.photoAlt ?? service.imageAlt,
  });
}
