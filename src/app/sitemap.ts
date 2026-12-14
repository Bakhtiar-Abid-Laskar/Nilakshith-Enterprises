import type { MetadataRoute } from 'next';
import { BLOG_POSTS, type BlogPost } from '@/content/blog';
import { CERTIFICATES, hasCertificates } from '@/content/certificates';
import { PROJECTS, hasProjects } from '@/content/projects';
import { SERVICES_LIST } from '@/content/services';
import { SITE } from '@/content/site';

function getBlogLastModified(post: BlogPost): Date | undefined {
  const parsed = new Date(post.modifiedDate);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const allProjectImages = Array.from(
    new Set(PROJECTS.flatMap((p) => p.photos.map((photo) => `${SITE.url}${photo.src}`)))
  );
  const allCertImages = CERTIFICATES.map((c) => `${SITE.url}${c.src}`);

  const staticRoutes: Array<{
    path: string;
    images?: string[];
  }> = [
    {
      path: '/',
      images: [
        `${SITE.url}/images/og-nilakshith.webp`,
        `${SITE.url}/assets/img/hero-solutions.webp`,
        ...allProjectImages.slice(0, 6),
      ],
    },
    {
      path: '/services',
      images: SERVICES_LIST.map((s) => `${SITE.url}${s.imageSrc}`),
    },
    ...SERVICES_LIST.map((s) => ({
      path: `/${s.slug}`,
      images: [s.photoSrc ? `${SITE.url}${s.photoSrc}` : `${SITE.url}${s.imageSrc}`],
    })),
    { path: '/contact' },
    ...(hasProjects()
      ? [
          {
            path: '/projects',
            images: allProjectImages,
          },
          ...PROJECTS.map((p) => ({
            path: `/projects/${p.slug}`,
            images: p.photos.map((photo) => `${SITE.url}${photo.src}`),
          })),
        ]
      : []),
    ...(hasCertificates()
      ? [
          {
            path: '/certifications',
            images: allCertImages,
          },
        ]
      : []),
    {
      path: '/about',
      images: [...allCertImages.slice(0, 3), ...allProjectImages.slice(0, 3)],
    },
    { path: '/blog' },
    { path: '/privacy' },
    { path: '/terms' },
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: route.path === '/' ? `${SITE.url}/` : `${SITE.url}${route.path}`,
    ...(route.images && route.images.length > 0 ? { images: route.images } : {}),
  }));

  for (const post of BLOG_POSTS) {
    const lastModified = getBlogLastModified(post);
    entries.push({
      url: `${SITE.url}/blog/${post.slug}`,
      ...(lastModified ? { lastModified } : {}),
    });
  }

  return entries;
}
