import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';
import { GET as getLlmsTxt } from '@/app/llms.txt/route';
import { GET as getLlmsFullTxt } from '@/app/llms-full.txt/route';
import { proxy } from '@/proxy';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { BLOG_POSTS } from '@/content/blog';
import { SERVICES_LIST } from '@/content/services';
import { SITE, SITE_HOME_DESCRIPTION, SITE_HOME_TITLE } from '@/content/site';
import { buildLocalBusinessNode } from '@/lib/jsonld';

const DISCONTINUED_BROADBAND_PATTERN =
  /\b(broadband|ftth|internet service provider|isp|fiber plans?|broadband plans?|internet plans?|unlimited internet|high-speed internet|internet connection|wifi connection|wi-fi connection|internet packages?|xstream)\b/i;

describe('SEO, GEO & Discontinued Broadband Guards', () => {
  it('uses canonical apex domain without www everywhere', () => {
    expect(SITE.url).toBe('https://nilakshithenterprise.com');
    expect(SITE_HOME_TITLE.length).toBeLessThanOrEqual(60);
    expect(SITE_HOME_DESCRIPTION.length).toBeLessThanOrEqual(160);
    const rb = robots();
    expect(rb.sitemap).toBe('https://nilakshithenterprise.com/sitemap.xml');

    const entries = sitemap();
    expect(entries.length).toBeGreaterThanOrEqual(20);
    expect(entries.find((entry) => entry.url === `${SITE.url}/`)?.lastModified).toBeUndefined();
    for (const entry of entries) {
      expect(entry.url.startsWith('https://nilakshithenterprise.com')).toBe(true);
      expect(entry.url).not.toContain('www.');
      expect(entry.url).not.toContain('broadband');
      expect(entry.url).not.toContain('/design');
      expect(entry.url).not.toContain('/3d-lab');
    }

    for (const post of BLOG_POSTS) {
      const entry = entries.find((candidate) => candidate.url === post.canonical);
      const lastModified = entry?.lastModified;
      expect(lastModified).toBeDefined();
      if (lastModified) {
        const sitemapDate =
          lastModified instanceof Date ? lastModified : new Date(lastModified);
        expect(sitemapDate.toISOString()).toBe(new Date(post.modifiedDate).toISOString());
      }
    }
  });

  it('returns HTTP 410 Gone with noindex for discontinued broadband URLs', async () => {
    for (const path of [
      '/broadband',
      '/broadband.html',
      '/blog/fiber-broadband-vs-mobile-hotspot-silchar',
      '/blog/fiber-broadband-vs-mobile-hotspot-silchar.html',
    ]) {
      const res = proxy(new NextRequest(`https://nilakshithenterprise.com${path}`));
      expect(res.status).toBe(410);
      expect(res.headers.get('X-Robots-Tag')).toContain('noindex');
      const body = await res.text();
      expect(body).toContain('410 Gone');
      expect(body).not.toMatch(DISCONTINUED_BROADBAND_PATTERN);
    }
  });

  it('has unique titles and descriptions and zero discontinued broadband terms across services and blog', () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();

    for (const svc of SERVICES_LIST) {
      expect(titles.has(svc.metaTitle)).toBe(false);
      expect(descriptions.has(svc.metaDescription)).toBe(false);
      expect(svc.metaTitle.length).toBeLessThanOrEqual(60);
      expect(svc.metaDescription.length).toBeLessThanOrEqual(160);
      titles.add(svc.metaTitle);
      descriptions.add(svc.metaDescription);

      const combined = [
        svc.name,
        svc.h1,
        svc.metaTitle,
        svc.metaDescription,
        svc.heroIntro,
        svc.answerSummary,
        svc.audienceNote,
        ...svc.offers.flatMap((o) => [o.title, o.description]),
        ...svc.faqs.flatMap((f) => [f.question, f.answer]),
      ]
        .filter(Boolean)
        .join(' ');
      expect(combined).not.toMatch(DISCONTINUED_BROADBAND_PATTERN);
    }

    for (const post of BLOG_POSTS) {
      expect(titles.has(post.title)).toBe(false);
      expect(descriptions.has(post.description)).toBe(false);
      expect(post.title.length).toBeLessThanOrEqual(70);
      expect(post.description.length).toBeLessThanOrEqual(160);
      titles.add(post.title);
      descriptions.add(post.description);

      expect(post.canonical).toBe(`https://nilakshithenterprise.com/blog/${post.slug}`);
      const combined = `${post.title} ${post.description} ${post.mainHtml}`;
      expect(combined).not.toMatch(DISCONTINUED_BROADBAND_PATTERN);
    }
  });

  it('serves clean llms.txt, llms-full.txt, and LocalBusiness schema without www or broadband terms', async () => {
    const llmsRes = getLlmsTxt();
    expect(llmsRes.status).toBe(200);
    const llmsText = await llmsRes.text();
    expect(llmsText).toContain('https://nilakshithenterprise.com/cctv-security');
    expect(llmsText).toContain('Office hours (IST):** Mon–Sat 9 AM–7 PM · Sunday closed');
    expect(llmsText).not.toContain('Verified Projects');
    expect(llmsText).not.toContain('6-vertical');
    expect(llmsText).not.toContain('www.nilakshithenterprise.com');
    expect(llmsText).not.toMatch(DISCONTINUED_BROADBAND_PATTERN);

    const llmsFullRes = getLlmsFullTxt();
    expect(llmsFullRes.status).toBe(200);
    const llmsFullText = await llmsFullRes.text();
    expect(llmsFullText).not.toContain('www.nilakshithenterprise.com');
    expect(llmsFullText).not.toMatch(DISCONTINUED_BROADBAND_PATTERN);
    expect(llmsFullText).not.toContain('Office hours: Office hours:');

    const lb = buildLocalBusinessNode();
    expect(lb['@id']).toBe('https://nilakshithenterprise.com/#business');
    expect(lb.url).toBe('https://nilakshithenterprise.com/');
    expect(lb['@type']).toBe('LocalBusiness');
    expect(lb.alternateName).toBe(SITE.shortName);
    expect(lb.taxID).toBe(SITE.gstin);
    expect('priceRange' in lb).toBe(false);
    expect(JSON.stringify(lb)).not.toMatch(DISCONTINUED_BROADBAND_PATTERN);
  });
});
