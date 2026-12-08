import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/content/blog';
import { hasProjects } from '@/content/projects';
import { SERVICES_LIST } from '@/content/services';
import { SITE } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }> = [
    { path: '/', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/services', changeFrequency: 'weekly', priority: 0.9 },
    ...SERVICES_LIST.map((s) => ({
      path: `/${s.slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
    { path: '/contact', changeFrequency: 'monthly', priority: 0.9 },
    ...(hasProjects()
      ? [{ path: '/projects', changeFrequency: 'weekly' as const, priority: 0.85 }]
      : []),
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/blog', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE.url}${route.path === '/' ? '' : route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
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
