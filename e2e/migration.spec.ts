import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const INDEXABLE_ROUTES = [
  '/',
  '/services',
  '/network-infrastructure',
  '/cctv-security',
  '/website-design',
  '/mobile-app-development',
  '/it-support',
  '/solar-energy',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/blog',
  '/blog/how-many-cctv-cameras-home-shop-silchar',
  '/blog/hikvision-vs-dahua-vs-cp-plus-assam',
  '/blog/why-office-wifi-drops-vlan-access-points',
  '/blog/what-to-check-before-signing-amc-barak-valley',
];

test.describe('Nilakshith Enterprise 5-service restructure verification', () => {
  for (const route of INDEXABLE_ROUTES) {
    test(`Route ${route} renders 200, H1, zero console errors, and Refrens banner`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => consoleErrors.push(err.message));

      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      expect(await page.locator('h1').count()).toBeGreaterThanOrEqual(1);

      const refrensLink = page.locator(
        '.footer__powered-by a[href="https://www.refrens.com/free-accounting-software"]'
      );
      await expect(refrensLink).toBeVisible();
      await expect(refrensLink.locator('img.footer__refrens-badge')).toBeVisible();
      expect(consoleErrors, `Console errors on ${route}`).toEqual([]);
    });
  }

  test('Home page preserves Airtel brand logo and verified customer claims', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('img[alt="Airtel"]').first()).toBeAttached();
    await expect(page.locator('body')).toContainText('500+');
    await expect(page.locator('body')).toContainText('2022');
  });

  test('Search UI is completely removed and legacy /search paths redirect cleanly', async ({
    page,
    request,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.locator('a[href="/search"], form[role="search"], .ne-header__search')).toHaveCount(0);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await expect(page.locator('a[href="/search"], form[role="search"], .ne-header__search')).toHaveCount(0);

    for (const from of ['/search', '/search.html']) {
      const res = await request.get(from, { maxRedirects: 0 });
      expect([301, 308]).toContain(res.status());
      expect(res.headers()['location']).toBe('/services');
    }
  });

  test('301/308 redirects for /broadband, /cctv, /networking, and *.html', async ({ request }) => {
    const checks: Array<[string, string]> = [
      ['/broadband', '/services'],
      ['/broadband.html', '/services'],
      ['/cctv', '/cctv-security'],
      ['/cctv.html', '/cctv-security'],
      ['/networking', '/network-infrastructure'],
      ['/networking.html', '/network-infrastructure'],
    ];
    for (const [from, to] of checks) {
      const res = await request.get(from, { maxRedirects: 0 });
      expect([301, 308]).toContain(res.status());
      expect(res.headers()['location']).toBe(to);
    }
  });

  test('Services dropdown, query prefill, and simplified enquiry form disclosure work', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await page.locator('.nav-menu__dropdown-trigger').click();
    await expect(page.locator('.nav-dropdown a[href="/solar-energy"]')).toBeVisible();

    await page.goto('/contact?service=solar-energy');
    await expect(page.locator('#form-service')).toHaveValue('Solar Energy Solutions');

    // Expand More details to verify conditional site address visibility across services
    await page.locator('#form-more-details > summary').click();
    await expect(page.locator('#form-onsite-address')).toBeVisible();

    await page.locator('#form-service').selectOption('Website Design & Development');
    await expect(page.locator('#form-onsite-address')).toHaveCount(0);

    await page.locator('#form-service').selectOption('Mobile App Development');
    await expect(page.locator('#form-onsite-address')).toHaveCount(0);

    await page.locator('#form-service').selectOption('IT Support & Technical Services');
    await expect(page.locator('#form-onsite-address')).toBeVisible();

    await page.locator('#form-service').selectOption('CCTV & Security Surveillance Solutions');
    await expect(page.locator('#form-onsite-address')).toBeVisible();

    await page.locator('#form-service').selectOption('Network Infrastructure & IT Solutions');
    await expect(page.locator('#form-onsite-address')).toBeVisible();
  });

  test('No horizontal overflow at 360px, 768px, and 1280px', async ({ page }) => {
    for (const width of [360, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      for (const route of ['/', '/services', '/solar-energy', '/contact']) {
        await page.goto(route);
        const overflow = await page.evaluate(() => {
          window.scrollTo(50, 0);
          return window.scrollX > 0;
        });
        expect(overflow, `Overflow on ${route} at ${width}px`).toBe(false);
      }
    }
  });

  test('Axe accessibility audit passes without critical violations', async ({ page }) => {
    test.slow();
    for (const route of ['/', '/services', '/network-infrastructure', '/solar-energy', '/contact']) {
      await page.goto(route);
      const results = await new AxeBuilder({ page }).analyze();
      const critical = results.violations.filter((v) => v.impact === 'critical');
      expect(critical, `Critical a11y violations on ${route}`).toEqual([]);
    }
  });
});
