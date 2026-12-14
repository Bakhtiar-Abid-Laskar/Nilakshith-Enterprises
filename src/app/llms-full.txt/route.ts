import { BLOG_POSTS } from '@/content/blog';
import { CERTIFICATES } from '@/content/certificates';
import { PROJECTS, PROJECT_CATEGORY_LABELS } from '@/content/projects';
import { SERVICES_LIST } from '@/content/services';
import { SITE } from '@/content/site';

export const dynamic = 'force-static';

export function GET() {
  const sections: string[] = [
    `# ${SITE.name} — Full Site Reference`,
    '',
    `> ${SITE.entitySummary}`,
    '',
    '> Optional text reference for discovery. The linked pages are the canonical source for current service and contact information.',
    '',
    '## Business identity and contact',
    `- **Name:** ${SITE.name}`,
    `- **Established:** ${SITE.foundingYear}`,
    `- **Address:** ${SITE.address.fullAddress}`,
    `- **Phone:** ${SITE.phoneDisplay}`,
    `- **WhatsApp:** ${SITE.whatsappDefaultUrl}`,
    `- **Email:** ${SITE.email}`,
    `- **Office hours (IST):** ${SITE.hours.display}`,
    `- **Emergency support:** ${SITE.hours.emergencyDisplay} at ${SITE.phoneDisplay}`,
    `- **Service area:** ${SITE.serviceArea}`,
    `- **GSTIN:** ${SITE.gstin}`,
    '',
    '---',
    '',
    '## Detailed Service Catalogue & FAQs',
  ];

  for (const svc of SERVICES_LIST) {
    sections.push(
      '',
      `### ${svc.name} (${SITE.url}/${svc.slug})`,
      '',
      svc.answerSummary,
      '',
      '**Offerings included:**',
      ...svc.offers.map((offer) => `- **${offer.title}:** ${offer.description}`),
      '',
      '**Frequently Asked Questions:**',
      ...svc.faqs.flatMap((faq) => [`- **Q: ${faq.question}**`, `  A: ${faq.answer}`])
    );
  }

  sections.push(
    '',
    '---',
    '',
    '## Credentials and partner appointments',
    ''
  );
  for (const cert of CERTIFICATES) {
    sections.push(
      `- **${cert.title}** (${cert.kindLabel})`,
      `  - Issuer: ${cert.issuer}`,
      `  - Date: ${cert.displayDate}`,
      `  - Scope: ${cert.customerMeaning}`
    );
  }

  sections.push(
    '',
    '---',
    '',
    '## Selected project examples',
    ''
  );
  for (const project of PROJECTS) {
    sections.push(
      `### ${project.name} (${SITE.url}/projects/${project.slug})`,
      `- **Category:** ${PROJECT_CATEGORY_LABELS[project.category]}`,
      ...(project.location ? [`- **Location:** ${project.location}`] : []),
      `- **Challenge:** ${project.problem}`,
      `- **Implementation:** ${project.solution}`,
      ''
    );
  }

  sections.push('---', '', '## Practical Engineering Guides', '');
  for (const post of BLOG_POSTS) {
    sections.push(`- [${post.title}](${post.canonical}): ${post.description}`);
  }

  return new Response(`${sections.join('\n')}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
