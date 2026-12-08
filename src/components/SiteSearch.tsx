'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { SEARCH_INDEX, type SearchIndexItem } from '@/content/searchIndex';

function editDist(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const dp: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j += 1) dp[0][j] = j;
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      dp[i][j] =
        a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[a.length][b.length];
}

export function searchSiteIndex(query: string): SearchIndexItem[] {
  const raw = query.trim();
  const q = raw.toLowerCase();
  if (!q) return [];
  const tokens = q.split(/\s+/).filter(Boolean);

  return SEARCH_INDEX.map((item) => {
    const hay = `${item.title} ${item.desc} ${item.keywords}`.toLowerCase();
    const words = hay.split(/\W+/).filter(Boolean);
    let score = 0;
    tokens.forEach((tok) => {
      if (hay.includes(tok)) {
        score += item.title.toLowerCase().includes(tok) ? 5 : 2;
      } else if (tok.length >= 4) {
        const fuzzy = words.some((w) => editDist(tok, w) <= 1);
        if (fuzzy) score += 1;
      }
    });
    return { item, score };
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.item);
}

export function SiteSearch() {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const initial = new URLSearchParams(window.location.search).get('q') || '';
      if (initial) setQuery(initial);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const results = useMemo(() => searchSiteIndex(query), [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = new URL(window.location.href);
    if (query.trim()) url.searchParams.set('q', query.trim());
    else url.searchParams.delete('q');
    window.history.replaceState({}, '', url.toString());
  };

  return (
    <>
      <form
        id="site-search-form"
        role="search"
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          gap: 'var(--space-2)',
          flexWrap: 'wrap',
          marginBottom: 'var(--space-5)',
        }}
      >
        <label htmlFor="site-search-input" className="sr-only">
          Search services, plans, or guides
        </label>
        <input
          type="search"
          id="site-search-input"
          name="q"
          className="ds-input"
          placeholder="Search e.g. CCTV, Solar, Website, IT AMC, VLAN..."
          autoComplete="off"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ flex: '1 1 260px', minHeight: '48px' }}
        />
        <button type="submit" className="ds-btn ds-btn--primary">
          Search
        </button>
      </form>

      <div id="site-search-status" aria-live="polite" style={{ marginBottom: 'var(--space-3)', color: 'var(--color-text-secondary)' }}>
        {!query.trim()
          ? 'Type a keyword above or choose a popular topic: network, CCTV, website, IT support, solar.'
          : results.length === 0
            ? `No results found for "${query.trim()}".`
            : `Found ${results.length} result${results.length === 1 ? '' : 's'} for "${query.trim()}":`}
      </div>

      <div id="site-search-results" style={{ display: 'grid', gap: 'var(--space-3)' }}>
        {query.trim() && results.length === 0 && (
          <div
            className="card"
            style={{
              padding: 'var(--space-5)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
            }}
          >
            <p style={{ marginBottom: 'var(--space-3)' }}>
              Try searching for <strong>network</strong>, <strong>CCTV</strong>,{' '}
              <strong>website</strong>, <strong>IT support</strong>, or <strong>solar</strong>, or
              contact our Silchar team directly.
            </p>
            <Link href="/contact" className="btn btn--primary">
              Contact Us
            </Link>
          </div>
        )}

        {results.map((item) => (
          <article
            key={item.url}
            style={{
              padding: 'var(--space-4)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--color-bg-page)',
            }}
          >
            <h2 style={{ fontSize: '1.15rem', marginBottom: '6px' }}>
              <Link
                href={item.url}
                style={{ display: 'inline-flex', alignItems: 'center', minHeight: '44px' }}
              >
                {item.title}
              </Link>
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '6px' }}>
              {item.desc}
            </p>
            <small style={{ color: 'var(--color-text-tertiary)' }}>{item.url}</small>
          </article>
        ))}
      </div>
    </>
  );
}
