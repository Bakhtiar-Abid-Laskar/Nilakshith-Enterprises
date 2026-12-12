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
    '## Business & Contact Details',
    `- **Legal / Trading Name:** ${SITE.name}`,
    `- **GSTIN:** ${SITE.gstin}`,
    `- **Office Address:** ${SITE.address.fullAddress}`,
    `- **Phone / WhatsApp:** ${SITE.phoneDisplay} (${SITE.whatsappBaseUrl})`,
    `- **Email:** ${SITE.email}`,
    `- **Office Hours:** ${SITE.hours.display}`,
    `- **Emergency Line:** ${SITE.hours.emergencyDisplay} (${SITE.phoneDisplay})`,
    `- **Service Area:** ${SITE.serviceArea}`,
    `- **Google Maps:** ${SITE.address.mapsUrl}`,
    '',
    '## Core Pages',
    `- [Home](${SITE.url}/): Overview of CCTV installation & AMC, IT networking, web & app development, IT support, and solar engineering services in Silchar.`,
    `- [All Services](${SITE.url}/services): Complete 6-vertical hub with Silchar, Cachar & Barak Valley dispatch info.`,
    `- [Verified Projects](${SITE.url}/projects): Real field installations documented with hardware captions.`,
    `- [Certifications & Credentials](${SITE.url}/certifications): Authorised partner appointments and engineering training credentials.`,
    `- [About Nilakshith Enterprise](${SITE.url}/about): Company background (Est. ${SITE.foundingYear}), client roster, and service coverage.`,
    `- [Contact & Quote](${SITE.url}/contact): Project enquiry form, Rangirkhari office directions, and hours.`,
    `- [Engineering Blog](${SITE.url}/blog): Practical guides on CCTV camera sizing, DVR vs NVR, office LAN/VLAN networking, and AMC contracts.`,
    '',
    '## Services',
    ...SERVICES_LIST.map(
      (svc) => `- [${svc.name}](${SITE.url}/${svc.slug}): ${svc.cardSummary}`
    ),
    '',
    '## Verified Credentials',
    ...CERTIFICATES.map(
      (cert) =>
        `- **${cert.title}** (${cert.kindLabel}) — Issued by ${cert.issuer} (${cert.displayDate}). ${cert.customerMeaning}`
    ),
    '',
    '## Featured Verified Installations',
    ...PROJECTS.map(
      (project) =>
        `- [${project.name}](${SITE.url}/projects/${project.slug}) (${PROJECT_CATEGORY_LABELS[project.category]}): ${project.solution}`
    ),
    '',
    '## Technical Guides',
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
