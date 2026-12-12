import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/home.css';
import '@/styles/pages.css';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger } from '@/components/motion/Stagger';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { ConvergingCta } from '@/components/ui/ConvergingCta';
import { BLOG_POSTS } from '@/content/blog';
import { SITE } from '@/content/site';
import {
  JsonLd,
  buildBreadcrumbNode,
  buildLocalBusinessNode,
  buildWebsiteNode,
} from '@/lib/jsonld';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'CCTV, IT Networking & AMC Guides in Silchar | Nilakshith Blog',
  description:
    'Practical engineering guides on CCTV camera sizing, DVR vs NVR, AMC contracts, and office LAN/VLAN networking in Silchar, Assam by Nilakshith Enterprise.',
  path: '/blog',
  ogTitle: 'CCTV, IT Networking & AMC Guides | Nilakshith Enterprise Blog',
  ogDescription:
    'Practical guides on CCTV camera planning, DVR vs NVR, AMC contracts, and office LAN/WAN networking in Silchar, Assam.',
});

export default function BlogIndexPage() {
  return (
    <main id="main-content">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            buildLocalBusinessNode(),
            buildWebsiteNode(),
            buildBreadcrumbNode([
              { name: 'Home', url: `${SITE.url}/` },
              { name: 'Blog', url: `${SITE.url}/blog` },
            ]),
            {
              '@type': 'Blog',
              '@id': `${SITE.url}/blog#webpage`,
              name: 'Nilakshith Enterprise Engineering Blog',
              description:
                'Practical engineering guides on CCTV camera installation, AMC maintenance, and IT networking in Silchar, Assam.',
              url: `${SITE.url}/blog`,
              inLanguage: 'en-IN',
              isPartOf: { '@id': `${SITE.url}/#website` },
              publisher: { '@id': `${SITE.url}/#business` },
              blogPost: BLOG_POSTS.map((post) => ({
                '@type': 'BlogPosting',
                headline: post.cardTitle,
                url: post.canonical,
                datePublished: post.publishedDate,
                dateModified: post.modifiedDate,
              })),
            },
          ],
        }}
      />

      <section className="ne-page-hero" data-strip-accent="1">
        <div className="ds-container">
          <div className="ne-page-hero__inner">
            <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Blog' }]} />
            <Reveal variant="up" immediate delay={0}>
              <span className="ds-spec-caption">GUIDES &amp; LOCAL TIPS</span>
            </Reveal>
            <Reveal variant="mask" immediate delay={0}>
              <h1 className="ds-h1" style={{ marginTop: '8px' }}>
                CCTV, IT Networking &amp; AMC Guides for Silchar
              </h1>
            </Reveal>
            <Reveal variant="up" immediate delay={0.06}>
              <p className="ds-body" style={{ marginTop: '12px' }}>
                Practical, field-tested advice for homes, shops, schools, and offices in Silchar,
                Cachar, and Barak Valley.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="ds-section ds-surface-white" data-strip-accent="2">
        <div className="ds-container">
          <Stagger alternating className="ne-grid-2">
            {BLOG_POSTS.map((post, idx) => (
              <div key={post.slug} data-stagger-item="">
                <article className="ds-card-spec ne-blog-card" style={{ height: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="ds-spec-caption" style={{ color: 'var(--blue-600)' }}>
                      {String(idx + 1).padStart(2, '0')} · {post.cardTag}
                    </span>
                    <span className="ds-spec-caption">{post.readTime}</span>
                  </div>
                  <h2 className="ds-h3" style={{ marginTop: '8px' }}>
                    <Link
                      href={`/blog/${post.slug}`}
                      style={{ color: 'var(--ink-950)', textDecoration: 'none' }}
                    >
                      {post.cardTitle}
                    </Link>
                  </h2>
                  <p className="ds-body" style={{ fontSize: '0.9375rem', marginTop: '6px' }}>
                    {post.cardDesc}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="ds-link-arrow"
                    style={{ marginTop: 'auto' }}
                  >
                    <span>Read guide</span>
                    <span className="ne-blog-card__arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </article>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      <ConvergingCta />
    </main>
  );
}
