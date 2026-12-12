import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/home.css';
import '@/styles/pages.css';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger } from '@/components/motion/Stagger';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { ConvergingCta } from '@/components/ui/ConvergingCta';
import { SITE } from '@/content/site';
import { JsonLd, buildBreadcrumbNode, buildLocalBusinessNode } from '@/lib/jsonld';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'CCTV, Network & IT Engineering Guides | Nilakshith Blog',
  description:
    'Practical engineering guides on CCTV camera planning, AMC contracts, and office LAN/VLAN networking in Silchar, Assam by Nilakshith Enterprise.',
  path: '/blog',
  ogTitle: 'CCTV, Network & IT Guides | Nilakshith Blog',
  ogDescription:
    'Practical guides on CCTV camera planning, AMC contracts, and office networking in Silchar, Assam.',
});

const BLOG_INDEX_CARDS = [
  {
    tag: 'CCTV · DEC 6, 2026',
    title: 'How Many CCTV Cameras Does a Home or Shop Need?',
    desc: 'Practical blind-spot checklist, camera placement, and recording storage sizing.',
    href: '/blog/how-many-cctv-cameras-home-shop-silchar',
    readTime: '4 min read',
  },
  {
    tag: 'CCTV HARDWARE · DEC 6, 2026',
    title: 'Hikvision vs. Dahua vs. CP Plus in Assam',
    desc: 'How weatherproofing, IR range, and warranty support compare in Assam.',
    href: '/blog/hikvision-vs-dahua-vs-cp-plus-assam',
    readTime: '5 min read',
  },
  {
    tag: 'NETWORKING · DEC 6, 2026',
    title: 'Why Office Wireless Drops Under Load — And How VLANs Fix It',
    desc: 'Resolving dead zones and congestion with managed access points and VLANs.',
    href: '/blog/why-office-wifi-drops-vlan-access-points',
    readTime: '4 min read',
  },
  {
    tag: 'AMC & SUPPORT · DEC 6, 2026',
    title: 'What to Check Before Signing an IT or CCTV AMC',
    desc: 'Response SLAs, spare-part terms, and preventive visits to confirm before signing.',
    href: '/blog/what-to-check-before-signing-amc-barak-valley',
    readTime: '4 min read',
  },
] as const;

export default function BlogIndexPage() {
  return (
    <main id="main-content">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            buildLocalBusinessNode(),
            buildBreadcrumbNode([
              { name: 'Home', url: SITE.url },
              { name: 'Blog', url: `${SITE.url}/blog` },
            ]),
            {
              '@type': 'Blog',
              '@id': `${SITE.url}/blog#webpage`,
              name: 'Nilakshith Enterprise Engineering Blog',
              url: `${SITE.url}/blog`,
              publisher: { '@id': `${SITE.url}/#business` },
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
                CCTV, Network &amp; IT Guides for Silchar
              </h1>
            </Reveal>
            <Reveal variant="up" immediate delay={0.06}>
              <p className="ds-body" style={{ marginTop: '12px' }}>
                Practical, field-tested advice for homes, shops, schools, and offices in Silchar and
                Barak Valley.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="ds-section ds-surface-white" data-strip-accent="2">
        <div className="ds-container">
          <Stagger alternating className="ne-grid-2">
            {BLOG_INDEX_CARDS.map((post, idx) => (
              <div key={post.href} data-stagger-item="">
                <article className="ds-card-spec ne-blog-card" style={{ height: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="ds-spec-caption" style={{ color: 'var(--blue-600)' }}>
                      0{idx + 1} · {post.tag}
                    </span>
                    <span className="ds-spec-caption">{post.readTime}</span>
                  </div>
                  <h2 className="ds-h3" style={{ marginTop: '8px' }}>
                    <Link href={post.href} style={{ color: 'var(--ink-950)', textDecoration: 'none' }}>
                      {post.title}
                    </Link>
                  </h2>
                  <p className="ds-body" style={{ fontSize: '0.9375rem', marginTop: '6px' }}>
                    {post.desc}
                  </p>
                  <Link href={post.href} className="ds-link-arrow" style={{ marginTop: 'auto' }}>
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
