import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '@/styles/pages.css';
import { BlogProgressBar } from '@/components/BlogProgressBar';
import { Reveal } from '@/components/motion/Reveal';
import { ConvergingCta } from '@/components/ui/ConvergingCta';
import { BLOG_POSTS, getBlogPostBySlug } from '@/content/blog';
import { SITE } from '@/content/site';
import { JsonLd } from '@/lib/jsonld';
import { buildPageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return buildPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    ogTitle: post.ogTitle,
    ogDescription: post.ogDesc,
    type: 'article',
    imageUrl: `${SITE.url}/images/og-nilakshith.webp`,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const wordCount = post.mainHtml.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length;
  const readMins = Math.max(2, Math.ceil(wordCount / 190));

  return (
    <main id="main-content" className="ds-surface-white">
      <BlogProgressBar />
      {post.jsonLd.map((ld, idx) => (
        <JsonLd key={idx} data={ld} />
      ))}

      <div className="ne-blog-shell">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 14px',
            background: 'var(--paper)',
            border: '1px solid var(--hairline)',
            borderRadius: 'var(--r-sm)',
            marginBottom: '20px',
          }}
        >
          <span className="ds-spec-caption">ESTIMATED READING TIME · {readMins} MIN</span>
          <span className="ds-spec-caption">Nilakshith Enterprise Engineering Team</span>
        </div>

        <Reveal variant="up" immediate delay={0}>
          <div dangerouslySetInnerHTML={{ __html: post.mainHtml }} />
        </Reveal>
      </div>

      <ConvergingCta
        title={`Need Help With ${post.relatedServiceLabel}?`}
        subtitle="Speak with our Rangirkhari, Silchar team for an on-site survey and itemized quotation."
        ctaHref={`/contact?service=${post.relatedServiceSlug}`}
      />
    </main>
  );
}
