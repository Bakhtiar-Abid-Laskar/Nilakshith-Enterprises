import { SITE } from '@/content/site';

/**
 * Builds an HTTP 410 Gone response for permanently discontinued legacy URLs
 * (such as old broadband / ISP pages) so search engines de-index them cleanly.
 */
export function buildGoneResponse(): Response {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <title>410 Gone — Service Discontinued | ${SITE.name}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #0A1633; background: #F4F8FF; margin: 0; padding: 48px 20px; }
    main { max-width: 640px; margin: 0 auto; background: #FFFFFF; border: 1px solid #CFE3FF; border-radius: 12px; padding: 32px; }
    h1 { font-size: 1.5rem; margin: 0 0 12px; color: #071B4D; }
    p { line-height: 1.6; color: #3B4660; margin: 0 0 16px; }
    ul { margin: 0 0 20px; padding-left: 20px; color: #3B4660; line-height: 1.7; }
    a { color: #0B4FE0; font-weight: 600; }
  </style>
</head>
<body>
  <main>
    <h1>410 Gone — Page Permanently Removed</h1>
    <p>This requested page has been permanently removed because that legacy service is discontinued.</p>
    <p>Our engineering team in Silchar focuses on:</p>
    <ul>
      <li><a href="${SITE.url}/cctv-security">CCTV Camera Installation &amp; AMC Maintenance</a></li>
      <li><a href="${SITE.url}/network-infrastructure">IT Networking &amp; Structured LAN/WAN Infrastructure</a></li>
      <li><a href="${SITE.url}/it-support">IT Support &amp; Office AMC</a></li>
      <li><a href="${SITE.url}/solar-energy">Solar Energy Solutions</a></li>
      <li><a href="${SITE.url}/services">All Current Services</a></li>
    </ul>
    <p>Need assistance? Call <a href="tel:${SITE.phone}">${SITE.phoneDisplay}</a> or visit our <a href="${SITE.url}/contact">Contact page</a>.</p>
  </main>
</body>
</html>`;

  return new Response(html, {
    status: 410,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
