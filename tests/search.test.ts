import { describe, expect, it } from 'vitest';
import { searchSiteIndex } from '@/components/SiteSearch';

describe('SiteSearch fuzzy matching', () => {
  it('returns empty list for blank queries', () => {
    expect(searchSiteIndex('   ')).toEqual([]);
  });

  it('returns no broadband service results', () => {
    expect(searchSiteIndex('broadband')).toEqual([]);
  });

  it('ranks Solar Energy and Network Infrastructure accurately', () => {
    const solar = searchSiteIndex('solar');
    expect(solar.length).toBeGreaterThan(0);
    expect(solar[0].url).toBe('/solar-energy');

    const network = searchSiteIndex('fiber optic');
    expect(network.some((r) => r.url === '/network-infrastructure')).toBe(true);
  });

  it('matches single-character typos via edit distance', () => {
    const results = searchSiteIndex('hikvison');
    expect(results.some((r) => r.url.includes('hikvision-vs-dahua'))).toBe(true);
  });
});
