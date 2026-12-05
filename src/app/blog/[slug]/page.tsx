import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BLOG_POSTS, getBlogPostBySlug } from '@/content/blog';
import { JsonLd } from '@/lib/jsonld';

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
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: post.canonical },
    openGraph: {
      type: 'article',
      title: post.ogTitle,
      description: post.ogDesc,
      url: post.canonical,
      siteName: 'Nilakshith Enterprise',
      locale: 'en_IN',
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <main id="main-content">
      {post.jsonLd.map((ld, idx) => (
        <JsonLd key={idx} data={ld} />
      ))}
      <div dangerouslySetInnerHTML={{ __html: post.mainHtml }} />
    </main>
  );
}
