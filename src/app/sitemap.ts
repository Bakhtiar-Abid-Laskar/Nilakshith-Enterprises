import type { MetadataRoute } from 'next';
import { BLOG_POSTS, type BlogPost } from '@/content/blog';
import { CERTIFICATES, hasCertificates } from '@/content/certificates';
import { PROJECTS, hasProjects } from '@/content/projects';
import { SERVICES_LIST } from '@/content/services';
import { SITE } from '@/content/site';

function getBlogLastModified(post: BlogPost, fallback: Date): Date {
  for (const node of post.jsonLd) {
    const graph = node['@graph'];
    if (Array.isArray(graph)) {
      for (const item of graph) {
        if (
          item &&
          typeof item === 'object' &&
          'dateModified' in item &&
          typeof (item as { dateModified?: unknown }).dateModified === 'string'
        ) {
          const parsed = new Date((item as { dateModified: string }).dateModified);
          if (!Number.isNaN(parsed.getTime())) return parsed;
        }
      }
    }
  }
  return fallback;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const buildDate = new Date();
  const allProjectImages = Array.from(
    new Set(PROJECTS.flatMap((p) => p.photos.map((photo) => `${SITE.url}${photo.src}`)))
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
      images: [
        `${SITE.url}/images/og-nilakshith.webp`,
        `${SITE.url}/assets/img/hero-solutions.webp`,
        ...allProjectImages.slice(0, 6),
      ],
    },
    {
      path: '/services',
      changeFrequency: 'weekly',
      priority: 0.9,
      images: SERVICES_LIST.map((s) => `${SITE.url}${s.imageSrc}`),
    },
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
    ...(hasCertificates()
      ? [
          {
            path: '/certifications',
            changeFrequency: 'monthly' as const,
            priority: 0.8,
            images: allCertImages,
          },
        ]
      : []),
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
    url: route.path === '/' ? `${SITE.url}/` : `${SITE.url}${route.path}`,
    lastModified: buildDate,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.images && route.images.length > 0 ? { images: route.images } : {}),
  }));

  for (const post of BLOG_POSTS) {
    entries.push({
      url: `${SITE.url}/blog/${post.slug}`,
      lastModified: getBlogLastModified(post, buildDate),
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  return entries;
}
