import type { MetadataRoute } from 'next';
import { SITE } from '@/content/site';

const CRAWLERS = [
  'Googlebot',
  'Bingbot',
  'Slurp',
  'DuckDuckBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'GPTBot',
  'ClaudeBot',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  '*',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: CRAWLERS.map((userAgent) => ({
      userAgent,
      allow: '/',
      disallow: ['/api/', '/search'],
    })),
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
