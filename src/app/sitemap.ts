import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/content/blog';
import { CERTIFICATES } from '@/content/certificates';
import { PROJECTS, hasProjects } from '@/content/projects';
import { SERVICES_LIST } from '@/content/services';
import { SITE } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date('2026-12-12T00:00:00+05:30');
  const allProjectImages = PROJECTS.flatMap((p) =>
    p.photos.map((photo) => `${SITE.url}${photo.src}`)
  );
  const allCertImages = CERTIFICATES.map((c) => `${SITE.url}${c.src}`);

  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
    images?: string[];
  }> = [
    {
      path: '/',
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [`${SITE.url}/images/og-nilakshith.webp`, ...allProjectImages.slice(0, 6)],
    },
    { path: '/services', changeFrequency: 'weekly', priority: 0.9 },
    ...SERVICES_LIST.map((s) => ({
      path: `/${s.slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      images: [s.photoSrc ? `${SITE.url}${s.photoSrc}` : `${SITE.url}${s.imageSrc}`],
    })),
    { path: '/contact', changeFrequency: 'monthly', priority: 0.9 },
    ...(hasProjects()
      ? [
          {
            path: '/projects',
            changeFrequency: 'weekly' as const,
            priority: 0.85,
            images: allProjectImages,
          },
          ...PROJECTS.map((p) => ({
            path: `/projects/${p.slug}`,
            changeFrequency: 'monthly' as const,
            priority: 0.8,
            images: p.photos.map((photo) => `${SITE.url}${photo.src}`),
          })),
        ]
      : []),
    {
      path: '/certifications',
      changeFrequency: 'monthly',
      priority: 0.8,
      images: allCertImages,
    },
    {
      path: '/about',
      changeFrequency: 'monthly',
      priority: 0.8,
      images: [...allCertImages.slice(0, 3), ...allProjectImages.slice(0, 3)],
    },
    { path: '/blog', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE.url}${route.path === '/' ? '' : route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.images && route.images.length > 0 ? { images: route.images } : {}),
  }));

  for (const post of BLOG_POSTS) {
    entries.push({
      url: `${SITE.url}/blog/${post.slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  return entries;
}
