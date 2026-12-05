const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const BASE_URL = 'https://www.nilakshithenterprise.com';

const EXCLUDED_FILES = new Set(['404.html', '500.html', 'search.html']);
const EXCLUDED_DIRS = new Set(['components', 'node_modules', '.git', '.agents', 'scripts', 'assets', 'brands', 'api']);

function collectHtmlFiles(dir, relBase = '') {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const relPath = relBase ? `${relBase}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (!EXCLUDED_DIRS.has(entry.name)) {
        results.push(...collectHtmlFiles(path.join(dir, entry.name), relPath));
      }
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      if (!EXCLUDED_FILES.has(relPath)) {
        results.push(relPath);
      }
    }
  }
  return results;
}

function toCleanUrl(relPath) {
  if (relPath === 'index.html') return `${BASE_URL}/`;
  if (relPath.endsWith('/index.html')) {
    return `${BASE_URL}/${relPath.slice(0, -'/index.html'.length)}`;
  }
  return `${BASE_URL}/${relPath.slice(0, -'.html'.length)}`;
}

function getPriorityAndFreq(relPath) {
  if (relPath === 'index.html') return { priority: '1.0', changefreq: 'weekly' };
  if (['broadband.html', 'cctv.html', 'networking.html'].includes(relPath)) {
    return { priority: '0.9', changefreq: 'monthly' };
  }
  if (relPath === 'blog/index.html' || relPath.startsWith('blog/')) {
    return { priority: '0.8', changefreq: 'monthly' };
  }
  if (relPath === 'contact.html') return { priority: '0.8', changefreq: 'monthly' };
  if (relPath === 'about.html') return { priority: '0.7', changefreq: 'monthly' };
  return { priority: '0.3', changefreq: 'yearly' };
}

const files = collectHtmlFiles(rootDir).sort();
const urlEntries = files.map((relPath) => {
  const fullPath = path.join(rootDir, relPath);
  const html = fs.readFileSync(fullPath, 'utf8');
  // Skip any page explicitly marked noindex
  if (/<meta\s+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) {
    return null;
  }
  const lastmod = fs.statSync(fullPath).mtime.toISOString().split('T')[0];
  const loc = toCleanUrl(relPath);
  const { priority, changefreq } = getPriorityAndFreq(relPath);

  let imageBlock = '';
  if (relPath === 'index.html') {
    imageBlock = `
    <image:image>
      <image:loc>${BASE_URL}/assets/img/hero-graphic-840.webp</image:loc>
      <image:title>Nilakshith Enterprise — Best WiFi, Broadband &amp; CCTV in Silchar</image:title>
    </image:image>`;
  }

  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>${imageBlock}
  </url>`;
}).filter(Boolean);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">

${urlEntries.join('\n\n')}

</urlset>
`;

fs.writeFileSync(path.join(rootDir, 'sitemap.xml'), xml, 'utf8');
console.log(`Generated sitemap.xml with ${urlEntries.length} canonical URLs.`);
