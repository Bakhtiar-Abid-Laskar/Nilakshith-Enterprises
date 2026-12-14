import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import '@/styles/home.css';
import '@/styles/services.css';
import '@/styles/pages.css';
import { ProjectDetailGallery } from '@/components/ProjectDetailGallery';
import { ServiceHero } from '@/components/sections/ServiceHero';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { ConvergingCta } from '@/components/ui/ConvergingCta';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { StripeBand } from '@/components/ui/StripeBand';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { PROJECT_CATEGORY_LABELS, PROJECTS, getProjectBySlug } from '@/content/projects';
import { SITE } from '@/content/site';
import {
  JsonLd,
  buildBreadcrumbNode,
  buildLocalBusinessNode,
  buildWebPageNode,
  buildWebsiteNode,
} from '@/lib/jsonld';
import { buildPageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: 'Project Not Found — Nilakshith Enterprise' };
  }

  const cover = project.photos[0];
  const categoryName = PROJECT_CATEGORY_LABELS[project.category];
  const suffix = ' | Nilakshith';
  const rawTitle = `${project.name}${suffix}`;
  const seoTitle =
    rawTitle.length <= 60
      ? rawTitle
      : `${project.name.slice(0, 60 - suffix.length - 1).trimEnd()}…${suffix}`;
  const seoDesc = `${categoryName} in Assam: ${project.solution}`.slice(0, 158);
  return buildPageMetadata({
    title: seoTitle,
    description: seoDesc,
    path: `/projects/${project.slug}`,
    ogTitle: `${project.name} — Nilakshith Enterprise`,
    ogDescription: project.solution,
    type: 'article',
    imageUrl: cover ? `${SITE.url}${cover.src}` : undefined,
    imageAlt: cover?.alt,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const cover = project.photos[0];
  const categoryName = PROJECT_CATEGORY_LABELS[project.category];
  const canonicalUrl = `${SITE.url}/projects/${project.slug}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildLocalBusinessNode(),
      buildWebsiteNode(),
      buildWebPageNode({
        url: canonicalUrl,
        name: project.name,
        description: project.solution,
        mainEntityId: `${canonicalUrl}#project`,
      }),
      buildBreadcrumbNode([
        { name: 'Home', url: `${SITE.url}/` },
        { name: 'Projects', url: `${SITE.url}/projects` },
        { name: project.name, url: canonicalUrl },
      ]),
      {
        '@type': 'CreativeWork',
        '@id': `${canonicalUrl}#project`,
        name: project.name,
        description: project.solution,
        url: canonicalUrl,
        creator: { '@id': `${SITE.url}/#business` },
        about: { '@id': `${SITE.url}/${project.category}#service` },
        image: project.photos.map((photo) => `${SITE.url}${photo.src}`),
        mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
      },
      {
        '@type': 'ImageGallery',
        '@id': `${canonicalUrl}#gallery`,
        name: project.name,
        description: project.solution,
        url: canonicalUrl,
        image: project.photos.map((photo) => ({
          '@type': 'ImageObject',
          url: `${SITE.url}${photo.src}`,
          contentUrl: `${SITE.url}${photo.src}`,
          caption: photo.caption || photo.alt,
          name: photo.alt,
        })),
      },
    ],
  };

  return (
    <main id="main-content" className="ds-stripe-notches">
      <JsonLd data={schemaGraph} />

      <ServiceHero
        breadcrumb={
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Projects', href: '/projects' },
              { label: project.name },
            ]}
          />
        }
        eyebrow={categoryName.toUpperCase()}
        title={project.name}
        description={project.solution}
        actions={
          <>
            <Button href={`/contact?service=${project.category}`} variant="primary">
              Enquire About This Service
            </Button>
            <Button
              href={SITE.whatsappDefaultUrl}
              external
              variant="whatsapp"
              data-wa-cta={`project-${project.slug}`}
            >
              <WhatsAppIcon size={18} />
              <span>WhatsApp Our Team</span>
            </Button>
          </>
        }
        illustration={
          cover ? (
            <div className="ne-svc-hero__photo-wrap">
              <Image
                src={cover.src}
                alt={cover.alt}
                fill
                priority
                placeholder={cover.blurDataURL ? 'blur' : 'empty'}
                blurDataURL={cover.blurDataURL}
                sizes="(max-width: 899px) 100vw, 42vw"
                className="ne-svc-hero__img"
              />
            </div>
          ) : undefined
        }
      />

      <StripeBand variant="hero-base" />

      <section className="ds-section ds-surface-white" data-strip-accent="2" aria-labelledby="project-scope-heading">
        <div className="ds-container">
          <div className="ne-project-detail-split">
            <DashedFrame>
              <Eyebrow align="left">PROJECT SUMMARY</Eyebrow>
              <h2 id="project-scope-heading" className="ds-h2" style={{ marginTop: '8px' }}>
                Scope &amp; Technical Execution
              </h2>
              <dl className="ne-project-card__details" style={{ marginTop: '16px' }}>
                <div>
                  <dt className="ne-project-card__dt">Service Discipline</dt>
                  <dd className="ne-project-card__dd">{categoryName}</dd>
                </div>
                {project.location && (
                  <div>
                    <dt className="ne-project-card__dt">Location</dt>
                    <dd className="ne-project-card__dd">{project.location}</dd>
                  </div>
                )}
                <div>
                  <dt className="ne-project-card__dt">{project.externalUrl ? 'Project brief' : 'Requirement'}</dt>
                  <dd className="ne-project-card__dd">{project.problem}</dd>
                </div>
                <div>
                  <dt className="ne-project-card__dt">
                    {project.externalUrl ? 'Website overview' : 'Execution Delivered'}
                  </dt>
                  <dd className="ne-project-card__dd">{project.solution}</dd>
                </div>
              </dl>
              <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {project.externalUrl && (
                  <Button href={project.externalUrl} external variant="primary">
                    Visit Live Website →
                  </Button>
                )}
                <Button href={`/${project.category}`} variant="secondary" compact>
                  Explore {categoryName} →
                </Button>
                <Button href="/projects" variant="text" compact>
                  ← Back to All Projects
                </Button>
              </div>
            </DashedFrame>
          </div>
        </div>
      </section>

      <section className="ds-section ds-surface-paper" data-strip-accent="3" aria-labelledby="project-photos-heading">
        <div className="ds-container">
          <Eyebrow align="left">
            {project.externalUrl ? 'WEBSITE PREVIEW' : 'FIELD PHOTOGRAPHS'}
          </Eyebrow>
          <h2 id="project-photos-heading" className="ds-h2" style={{ marginTop: '8px', marginBottom: '20px' }}>
            {project.externalUrl
              ? 'Homepage Hero Preview'
              : `Installation Gallery (${project.photos.length} ${
                  project.photos.length === 1 ? 'photo' : 'photos'
                })`}
          </h2>
          <ProjectDetailGallery
            projectName={project.name}
            categoryLabel={categoryName}
            photos={project.photos}
          />
        </div>
      </section>

      <ConvergingCta
        title="Discuss a similar project"
        subtitle="Contact our Silchar team to discuss your requirements or arrange an on-site assessment."
        ctaHref={`/contact?service=${project.category}`}
      />
    </main>
  );
}
