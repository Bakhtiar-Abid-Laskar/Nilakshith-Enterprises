import { BLOG_POSTS } from '@/content/blog';
import { CERTIFICATES } from '@/content/certificates';
import { PROJECTS, PROJECT_CATEGORY_LABELS } from '@/content/projects';
import { SERVICES_LIST } from '@/content/services';
import { SITE } from '@/content/site';

export const dynamic = 'force-static';

export function GET() {
  const lines: string[] = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.entitySummary}`,
    '',
    '> Optional text reference. Canonical service details and contact information are maintained on the linked website pages.',
    '',
    '## Business identity and contact',
    `- **Business name:** ${SITE.name}`,
    `- **Established:** ${SITE.foundingYear}`,
    `- **GSTIN:** ${SITE.gstin}`,
    `- **Office address:** ${SITE.address.fullAddress}`,
    `- **Phone and WhatsApp:** ${SITE.phoneDisplay} (${SITE.whatsappBaseUrl})`,
    `- **Email:** ${SITE.email}`,
    `- **Office hours (IST):** ${SITE.hours.display}`,
    `- **Emergency support:** ${SITE.hours.emergencyDisplay} at ${SITE.phoneDisplay}`,
    `- **Service area:** ${SITE.serviceArea}`,
    `- **Google Maps listing:** ${SITE.address.mapsUrl}`,
    '',
    '## Main pages',
    `- [Home](${SITE.url}/): Overview of CCTV, network infrastructure, IT support, website and app development, and solar services.`,
    `- [Services](${SITE.url}/services): Service summaries and links to the six service pages.`,
    `- [Project portfolio](${SITE.url}/projects): Selected project examples and installation details.`,
    `- [Credentials](${SITE.url}/certifications): Partner appointments and completed training.`,
    `- [About](${SITE.url}/about): Company background, experience, and service coverage.`,
    `- [Contact](${SITE.url}/contact): Phone, email, office address, hours, and enquiry form.`,
    `- [Guides](${SITE.url}/blog): Practical information on CCTV, office networks, and maintenance agreements.`,
    '',
    '## Services',
    ...SERVICES_LIST.map(
      (svc) => `- [${svc.name}](${SITE.url}/${svc.slug}): ${svc.cardSummary}`
    ),
    '',
    '## Credentials and partner appointments',
    ...CERTIFICATES.map(
      (cert) => `- **${cert.title}** — ${cert.kindLabel}; issuer: ${cert.issuer}; ${cert.displayDate}.`
    ),
    '',
    '## Selected project examples',
    ...PROJECTS.map(
      (project) =>
        `- [${project.name}](${SITE.url}/projects/${project.slug}) (${PROJECT_CATEGORY_LABELS[project.category]}): ${project.solution}`
    ),
    '',
    '## Practical guides',
    ...BLOG_POSTS.map((post) => `- [${post.title}](${post.canonical}): ${post.description}`),
    '',
    '## Extended Documentation',
    `- [Full Markdown Context (/llms-full.txt)](${SITE.url}/llms-full.txt)`,
  ];

  return new Response(`${lines.join('\n')}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
