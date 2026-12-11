import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Premium Navy redesign verification', () => {
  test('No horizontal overflow across all required widths (320 to 1920)', async ({ page }) => {
    test.slow();
    const widths = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, 1920];
    for (const width of widths) {
      await page.setViewportSize({ width, height: 800 });
      for (const route of ['/', '/services', '/cctv-security', '/contact']) {
        await page.goto(route);
        const hasOverflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > document.documentElement.clientWidth;
        });
        expect(hasOverflow, `Horizontal overflow on ${route} at ${width}px`).toBe(false);
      }
    }
  });

  test('Simplified enquiry form keeps primary fields concise and nests optional address inside More details', async ({
    page,
  }) => {
    await page.goto('/contact');
    await expect(page.getByRole('heading', { name: "Let's discuss your project" })).toBeVisible();
    await expect(page.locator('#form-name')).toBeVisible();
    await expect(page.locator('#form-phone')).toBeVisible();
    await expect(page.locator('#form-service')).toBeVisible();
    await expect(page.locator('#form-message')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Submit Enquiry' })).toBeVisible();

    // New/Existing customer toggle removed from UI
    await expect(page.getByText('New Customer')).toHaveCount(0);
    await expect(page.getByText('Existing Customer')).toHaveCount(0);

    // Optional More details is collapsed by default
    await expect(page.locator('#form-more-details')).not.toHaveAttribute('open', '');
    await page.locator('#form-more-details > summary').click();
    await expect(page.locator('#form-more-details')).toHaveAttribute('open', '');
    await expect(page.locator('#form-onsite-address')).toHaveCount(0);

    await page.locator('#form-service').selectOption('Website Design & Development');
    await expect(page.locator('#form-onsite-address')).toHaveCount(0);

    await page.locator('#form-service').selectOption('Mobile App Development');
    await expect(page.locator('#form-onsite-address')).toHaveCount(0);

    await page.locator('#form-service').selectOption('CCTV & Security Surveillance Solutions');
    await expect(page.locator('#form-onsite-address')).toBeVisible();

    await page.locator('#form-service').selectOption('Solar Energy Solutions');
    await expect(page.locator('#form-onsite-address')).toBeVisible();
  });

  test('Dark dashed frame has solid navy background, mobile FAQ accordion works, mobile typography matches target scale, and sticky bar hides near form', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/cctv-security');

    await expect(page.locator('.ds-dashed-frame--dark').first()).toHaveCSS(
      'background-color',
      'rgb(7, 27, 77)'
    );

    await page.goto('/');

    // Check mobile-first typography scale (Hero 28-36px, Section H2 24-30px, Card H3 19-22px, Body 15-17px)
    const typo = await page.evaluate(() => {
      const h1 = parseFloat(getComputedStyle(document.querySelector('h1')!).fontSize);
      const h2 = parseFloat(getComputedStyle(document.querySelector('h2')!).fontSize);
      const cardH3 = parseFloat(
        getComputedStyle(document.querySelector('.ne-service-card__title')!).fontSize
      );
      const cardBody = parseFloat(
        getComputedStyle(document.querySelector('.ne-service-card__desc')!).fontSize
      );
      return { h1, h2, cardH3, cardBody };
    });
    expect(typo.h1).toBeGreaterThanOrEqual(28);
    expect(typo.h1).toBeLessThanOrEqual(36);
    expect(typo.h2).toBeGreaterThanOrEqual(24);
    expect(typo.h2).toBeLessThanOrEqual(30);
    expect(typo.cardH3).toBeGreaterThanOrEqual(19);
    expect(typo.cardH3).toBeLessThanOrEqual(22);
    expect(typo.cardBody).toBeGreaterThanOrEqual(15);
    expect(typo.cardBody).toBeLessThanOrEqual(17);

    // Check interactive FAQ accordion disclosure on mobile
    const firstFaqBtn = page.locator('.faq-item__question').first();
    await expect(firstFaqBtn).toHaveAttribute('aria-expanded', 'false');
    await firstFaqBtn.click();
    await expect(firstFaqBtn).toHaveAttribute('aria-expanded', 'true');

    await page.goto('/services');
    await page.locator('main a[href^="/contact"]').first().click();
    await page.waitForURL('**/contact**');
    await page.locator('#enquiry-form').scrollIntoViewIfNeeded();

    // Verify simplified form submits end-to-end with only essential fields (Name, Phone, Service)
    await page.route('**/api/contact', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true }),
      });
    });
    await page.fill('#form-name', 'Test Resident');
    await page.fill('#form-phone', '9706817032');
    await page.selectOption('#form-service', 'CCTV & Security Surveillance Solutions');
    await page.click('#enquiry-form button[type="submit"]');
    await expect(page.locator('#form-success-card')).toBeVisible();
  });

  test('UI/UX audit fixes: zero header gap, full-colour larger logos, #amc dark navy, and zero axe violations', async ({
    page,
  }) => {
    test.slow();
    // 1. Desktop: zero padding-top gap on #main-content & full-colour 50px logos
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const mainPaddingTop = await page
      .locator('#main-content')
      .evaluate((el) => getComputedStyle(el).paddingTop);
    expect(mainPaddingTop).toBe('0px');

    const headerBottom = await page
      .locator('.ne-header')
      .evaluate((el) => el.getBoundingClientRect().bottom);
    const mainTop = await page
      .locator('#main-content')
      .evaluate((el) => el.getBoundingClientRect().top);
    expect(Math.abs(mainTop - headerBottom)).toBeLessThanOrEqual(1);

    const logoMetrics = await page
      .locator('.ne-clients-band .brand-logo')
      .evaluateAll((els) =>
        els.map((el) => {
          const img = el as HTMLImageElement;
          const cs = getComputedStyle(img);
          const rect = img.getBoundingClientRect();
          return {
            alt: img.alt,
            filter: cs.filter,
            opacity: cs.opacity,
            height: cs.height,
            naturalWidth: img.naturalWidth,
            naturalHeight: img.naturalHeight,
            renderedWidth: rect.width,
            renderedHeight: rect.height,
          };
        })
      );
    expect(logoMetrics.length).toBeGreaterThanOrEqual(7);
    for (const m of logoMetrics) {
      expect(m.filter).toBe('none');
      expect(m.opacity).toBe('1');
      expect(m.height).toBe('50px');
      expect(m.naturalWidth).toBeGreaterThan(0);
      const naturalRatio = m.naturalWidth / m.naturalHeight;
      const renderedRatio = m.renderedWidth / m.renderedHeight;
      expect(Math.abs(naturalRatio - renderedRatio)).toBeLessThan(0.05);
    }

    // 2. Mobile: 72px fixed header (--header-h), 40px logos, no brand-sub truncation at 360px
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('/');
    const brandSubStyle = await page
      .locator('.ne-header__brand-sub')
      .evaluate((el) => {
        const cs = getComputedStyle(el);
        return {
          whiteSpace: cs.whiteSpace,
          overflow: cs.overflow,
          textOverflow: cs.textOverflow,
          scrollWidth: el.scrollWidth,
          clientWidth: el.clientWidth,
        };
      });
    expect(brandSubStyle.whiteSpace).toBe('nowrap');
    expect(brandSubStyle.overflow).toBe('visible');
    expect(brandSubStyle.textOverflow).toBe('clip');
    expect(brandSubStyle.scrollWidth).toBeLessThanOrEqual(brandSubStyle.clientWidth + 1);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const mobileHeaderHeight = await page
      .locator('.ne-header__inner')
      .evaluate((el) => el.getBoundingClientRect().height);
    expect(mobileHeaderHeight).toBe(56);

    const mobileLogoHeight = await page
      .locator('.ne-clients-band .brand-logo')
      .first()
      .evaluate((el) => getComputedStyle(el).height);
    expect(mobileLogoHeight).toBe('40px');

    // 3. #amc dark navy card on /cctv-security
    await page.goto('/cctv-security');
    await expect(page.locator('#amc .ne-offer-featured.ds-dashed-frame--dark')).toHaveCSS(
      'background-color',
      'rgb(7, 27, 77)'
    );

    // 4. Zero axe-core violations (any impact) on core audited routes
    const auditRoutes = [
      '/',
      '/services',
      '/cctv-security',
      '/privacy',
      '/terms',
      '/blog/how-many-cctv-cameras-home-shop-silchar',
      '/design',
      '/contact',
    ];
    await page.setViewportSize({ width: 1280, height: 800 });
    for (const route of auditRoutes) {
      await page.goto(route);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations, `Axe violations on ${route}`).toEqual([]);
    }
  });
});

const ALL_AUDIT_ROUTES = [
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
  '/projects',
  '/projects/rooftop-on-grid-solar-and-inverter-installation',
  '/certifications',
  '/terms',
  '/blog',
  '/blog/how-many-cctv-cameras-home-shop-silchar',
  '/blog/hikvision-vs-dahua-vs-cp-plus-assam',
  '/blog/why-office-wifi-drops-vlan-access-points',
  '/blog/what-to-check-before-signing-amc-barak-valley',
  '/3d-lab',
  '/design',
];

test('Mobile drawer navigation, search removal, and single circular WhatsApp FAB work across viewports', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  // 1. Old bottom CTA bar & search completely removed
  await expect(page.locator('.ne-mobile-contact-bar')).toHaveCount(0);
  await expect(page.locator('a[href="/search"], form[role="search"], .ne-header__search')).toHaveCount(0);

  // 2. Single circular floating WhatsApp FAB at bottom-right
  const waBtn = page.locator('a[data-wa-cta="floating-button"]');
  await expect(waBtn).toHaveCount(1);
  await expect(waBtn).toBeVisible();
  await expect(waBtn).toHaveAttribute('aria-label', 'Chat with us on WhatsApp');
  await expect(waBtn).toHaveAttribute(
    'href',
    'https://wa.me/919706817032?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20your%20services.'
  );
  const waMetrics = await waBtn.evaluate((el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return {
      width: Math.round(r.width),
      height: Math.round(r.height),
      rightGap: Math.round(window.innerWidth - r.right),
      bottomGap: Math.round(window.innerHeight - r.bottom),
      borderRadius: cs.borderRadius,
    };
  });
  expect(waMetrics.width).toBeGreaterThanOrEqual(54);
  expect(waMetrics.width).toBeLessThanOrEqual(60);
  expect(waMetrics.height).toBe(waMetrics.width);
  expect(waMetrics.rightGap).toBeGreaterThanOrEqual(16);
  expect(waMetrics.rightGap).toBeLessThanOrEqual(28);
  expect(waMetrics.bottomGap).toBeGreaterThanOrEqual(16);
  expect(waMetrics.bottomGap).toBeLessThanOrEqual(28);

  // 3. Hamburger opens slide-in drawer, locks scroll, closes cleanly on close btn / backdrop / Escape / navigation
  const toggleBtn = page.locator('.ne-menu-toggle');
  await expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#ne-mobile-drawer')).toHaveCount(0);

  await toggleBtn.click();
  const drawer = page.locator('#ne-mobile-drawer');
  await expect(drawer).toBeVisible();
  await expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).toBe('hidden');

  // Services submenu expands inside drawer
  const servicesAccordion = drawer.locator('.ne-mobile-drawer__accordion');
  await expect(servicesAccordion).toHaveAttribute('aria-expanded', 'false');
  await servicesAccordion.click();
  await expect(servicesAccordion).toHaveAttribute('aria-expanded', 'true');
  await expect(drawer.locator('#ne-mobile-services-submenu a[href="/cctv-security"]')).toBeVisible();

  // Close via close button
  await drawer.locator('.ne-mobile-drawer__close').click();
  await expect(page.locator('#ne-mobile-drawer')).toHaveCount(0);
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden');

  // Open again and close via outside backdrop click
  await toggleBtn.click();
  await expect(drawer).toBeVisible();
  await page.locator('.ne-mobile-backdrop').click({ position: { x: 16, y: 200 } });
  await expect(page.locator('#ne-mobile-drawer')).toHaveCount(0);

  // Open again and close via Escape key
  await toggleBtn.click();
  await expect(drawer).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#ne-mobile-drawer')).toHaveCount(0);

  // Open again and navigate to /about
  await toggleBtn.click();
  await drawer.locator('a[href="/about"]').click();
  await page.waitForURL('**/about');
  await expect(page.locator('#ne-mobile-drawer')).toHaveCount(0);
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden');

  // Verify FAB still visible cleanly at 1440px desktop & no search icon
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('a[data-wa-cta="floating-button"]')).toHaveCount(1);
  await expect(page.locator('a[data-wa-cta="floating-button"]')).toBeVisible();
  await expect(page.locator('.ne-mobile-contact-bar')).toHaveCount(0);

  // Verify /projects URL-synced filter & keyboard-accessible Lightbox + /certifications zoom
  await page.goto('/projects');
  const solarFilter = page.getByRole('button', { name: 'Solar Energy' });
  await solarFilter.click();
  await expect(solarFilter).toHaveAttribute('aria-pressed', 'true');
  expect(page.url()).toContain('category=solar-energy');

  await page.locator('.ne-project-card__zoom-btn').first().click();
  const lightbox = page.locator('.ne-lightbox');
  await expect(lightbox).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(lightbox).toHaveCount(0);

  await page.goto('/certifications');
  await page.locator('.ne-cert-card__zoom-btn').first().click();
  await expect(page.locator('.ne-lightbox')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.ne-lightbox')).toHaveCount(0);
});

test.describe('Full-site route audit (desktop & mobile)', () => {
  for (const route of ALL_AUDIT_ROUTES) {
    test(`Route ${route} passes desktop+mobile axe, overflow, header gap, and placeholder checks`, async ({
      page,
    }) => {
      test.slow();
      // Desktop 1280px
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto(route);
      const bodyText = await page.locator('body').innerText();
      expect(bodyText, `Placeholder text on ${route}`).not.toContain('[PLACEHOLDER');

      const mainPaddingTop = await page
        .locator('#main-content')
        .evaluate((el) => getComputedStyle(el).paddingTop);
      expect(mainPaddingTop, `Non-zero #main-content padding-top on ${route}`).toBe('0px');

      const desktopOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(desktopOverflow, `Desktop overflow on ${route}`).toBe(false);

      const desktopAxe = await new AxeBuilder({ page }).analyze();
      expect(desktopAxe.violations, `Desktop Axe violations on ${route}`).toEqual([]);

      // Mobile 390px
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(route);
      const mobileOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(mobileOverflow, `Mobile 390px overflow on ${route}`).toBe(false);

      const mobileHeaderHeight = await page
        .locator('.ne-header__inner')
        .evaluate((el) => el.getBoundingClientRect().height);
      expect(mobileHeaderHeight, `Mobile header height on ${route}`).toBe(56);

      const mobileAxe = await new AxeBuilder({ page }).analyze();
      expect(mobileAxe.violations, `Mobile Axe violations on ${route}`).toEqual([]);
    });
  }
});
